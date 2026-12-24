"use client";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Search } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "../lib/utils";
import { useLocale } from "../lib/locale";
import { matchesQuery, normalizeText } from "../lib/match";
import { useDirection } from "../providers";
import { Icon } from "./icon";

type ItemRecord = {
  text: string;
  keywords: string[];
  disabled: boolean;
  group?: string;
  onSelect?: (value: string) => void;
};

type CommandState = {
  query: string;
  setQuery: (query: string) => void;
  listId: string;
  activeId: string | null;
  setActive: (id: string | null) => void;
  register: (id: string, item: ItemRecord) => void;
  unregister: (id: string) => void;
  visible: Set<string>;
  groupsShown: Set<string>;
  run: (id: string) => void;
  move: (step: 1 | -1 | "first" | "last") => void;
};
const CommandContext = createContext<CommandState | null>(null);
const GroupContext = createContext<string | undefined>(undefined);

function useCommand(part: string) {
  const state = useContext(CommandContext);
  if (!state) throw new Error(part + " must be inside Command.");
  return state;
}

export type CommandProps = ComponentPropsWithRef<"div"> & {
  /** Turns off the built-in filter when you filter the items yourself. */
  shouldFilter?: boolean;
  /** Wraps arrow-key movement from the last item to the first. */
  loop?: boolean;
  query?: string;
  onQueryChange?: (query: string) => void;
};

export function CommandRoot({
  shouldFilter = true,
  loop = true,
  query: controlledQuery,
  onQueryChange,
  className,
  ...props
}: CommandProps) {
  const [ownQuery, setOwnQuery] = useState("");
  const query = controlledQuery ?? ownQuery;
  const setQuery = useCallback(
    (next: string) => {
      if (controlledQuery === undefined) setOwnQuery(next);
      onQueryChange?.(next);
    },
    [controlledQuery, onQueryChange],
  );
  const items = useRef(new Map<string, ItemRecord>());
  const [version, setVersion] = useState(0);
  const [activeId, setActive] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const listId = "kh-command" + useId().replace(/:/g, "");

  const register = useCallback((id: string, item: ItemRecord) => {
    const known = items.current.get(id);
    items.current.set(id, item);
    if (
      !known ||
      known.text !== item.text ||
      known.disabled !== item.disabled ||
      known.keywords.join() !== item.keywords.join()
    )
      setVersion((v) => v + 1);
  }, []);
  const unregister = useCallback((id: string) => {
    items.current.delete(id);
    setVersion((v) => v + 1);
  }, []);

  const { visible, groupsShown } = useMemo(() => {
    void version;
    const visible = new Set<string>();
    const groupsShown = new Set<string>();
    for (const [id, item] of items.current)
      if (!shouldFilter || matchesQuery(query, item.text, item.keywords)) {
        visible.add(id);
        if (item.group) groupsShown.add(item.group);
      }
    return { visible, groupsShown };
  }, [query, shouldFilter, version]);

  const order = useCallback(() => {
    const nodes = root.current?.querySelectorAll<HTMLElement>(
      "[data-slot='command-item']:not([hidden]):not([data-disabled])",
    );
    return nodes ? Array.from(nodes).map((node) => node.id) : [];
  }, []);

  // Keep the first match active while typing.
  useEffect(() => {
    const ids = order();
    setActive((current) => (current && ids.includes(current) ? current : (ids[0] ?? null)));
  }, [query, version, order]);

  useEffect(() => {
    if (activeId)
      document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  const move = useCallback(
    (step: 1 | -1 | "first" | "last") => {
      const ids = order();
      if (ids.length === 0) return;
      if (step === "first") return setActive(ids[0]);
      if (step === "last") return setActive(ids[ids.length - 1]);
      const at = activeId ? ids.indexOf(activeId) : -1;
      let next = at + step;
      if (next < 0) next = loop ? ids.length - 1 : 0;
      if (next >= ids.length) next = loop ? 0 : ids.length - 1;
      setActive(ids[next]);
    },
    [activeId, loop, order],
  );

  const run = useCallback((id: string) => {
    const item = items.current.get(id);
    if (item && !item.disabled) item.onSelect?.(item.text);
  }, []);

  const state: CommandState = {
    query,
    setQuery,
    listId,
    activeId,
    setActive,
    register,
    unregister,
    visible,
    groupsShown,
    run,
    move,
  };
  return (
    <CommandContext.Provider value={state}>
      <div
        ref={root}
        data-slot="command"
        className={cn(
          "kh-command flex min-w-0 flex-col overflow-hidden bg-popover text-popover-foreground font-text text-dialog",
          className,
        )}
        {...props}
      />
    </CommandContext.Provider>
  );
}

export type CommandInputProps = Omit<ComponentPropsWithRef<"input">, "value"> & {
  /** Content after the field, such as a Kbd hint. */
  end?: ReactNode;
};
export function CommandInput({
  className,
  end,
  onKeyDown,
  "aria-label": label,
  ...props
}: CommandInputProps) {
  const command = useCommand("Command.Input");
  const { messages } = useLocale();
  const keys = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.nativeEvent.isComposing) return;
    const actions: Record<string, () => void> = {
      ArrowDown: () => command.move(1),
      ArrowUp: () => command.move(-1),
      Home: () => command.move("first"),
      End: () => command.move("last"),
      PageDown: () => command.move("last"),
      PageUp: () => command.move("first"),
      Enter: () => command.activeId && command.run(command.activeId),
    };
    const action = actions[event.key];
    if (!action) return;
    if ((event.key === "Home" || event.key === "End") && event.currentTarget.value) return;
    event.preventDefault();
    action();
  };
  return (
    <div className="kh-command-search flex items-center gap-2 px-4 py-3 bg-input text-input-foreground">
      <Icon icon={Search} />
      <input
        role="combobox"
        aria-expanded="true"
        aria-controls={command.listId}
        aria-autocomplete="list"
        aria-activedescendant={command.activeId ?? undefined}
        aria-label={label ?? messages.search}
        autoComplete="off"
        spellCheck={false}
        data-slot="command-input"
        value={command.query}
        onChange={(event) => command.setQuery(event.target.value)}
        onKeyDown={keys}
        className={cn(
          "min-w-0 flex-1 bg-transparent font-text text-dialog text-current outline-none placeholder:text-muted-foreground",
          className,
        )}
        {...props}
      />
      {end}
    </div>
  );
}

export function CommandList({
  className,
  "aria-label": label,
  ...props
}: ComponentPropsWithRef<"div">) {
  const command = useCommand("Command.List");
  const { messages } = useLocale();
  return (
    <div
      id={command.listId}
      role="listbox"
      aria-label={label ?? messages.search}
      data-slot="command-list"
      className={cn("kh-command-list max-h-80 overflow-y-auto p-2", className)}
      {...props}
    />
  );
}

/** Shown while a search matches nothing. Defaults to a translated "No results". */
export function CommandEmpty({
  className,
  children,
  ...props
}: ComponentPropsWithRef<"div">) {
  const command = useCommand("Command.Empty");
  const { messages } = useLocale();
  if (!command.query || command.visible.size > 0) return null;
  return (
    <div
      role="status"
      data-slot="command-empty"
      className={cn("px-3 py-4 text-center text-sm text-muted-foreground", className)}
      {...props}
    >
      {children ?? messages.noResults}
    </div>
  );
}

export function CommandGroup({
  heading,
  className,
  children,
  ...props
}: ComponentPropsWithRef<"div"> & { heading?: ReactNode }) {
  const command = useCommand("Command.Group");
  const id = "kh-group" + useId().replace(/:/g, "");
  const shown = !command.query || command.groupsShown.has(id);
  return (
    <GroupContext.Provider value={id}>
      <div
        role="group"
        aria-labelledby={heading ? id + "-heading" : undefined}
        data-slot="command-group"
        hidden={!shown}
        className={cn("kh-command-group", className)}
        {...props}
      >
        {heading && (
          <div
            id={id + "-heading"}
            aria-hidden="true"
            className="ps-3 pe-3 pt-1 font-hand text-lg leading-tight text-muted-foreground rtl:leading-ar"
          >
            {heading}
          </div>
        )}
        {children}
      </div>
    </GroupContext.Provider>
  );
}

function highlight(text: string, query: string) {
  const plainQuery = query.trim();
  if (!plainQuery) return text;
  const at = text.toLocaleLowerCase().indexOf(plainQuery.toLocaleLowerCase());
  if (at < 0 || normalizeText(plainQuery) !== plainQuery.toLocaleLowerCase()) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="kh-command-match">{text.slice(at, at + plainQuery.length)}</mark>
      {text.slice(at + plainQuery.length)}
    </>
  );
}

export type CommandItemProps = Omit<ComponentPropsWithRef<"div">, "onSelect"> & {
  /** Text to search and pass to onSelect. Defaults to the item's text. */
  value?: string;
  keywords?: string[];
  disabled?: boolean;
  onSelect?: (value: string) => void;
};
export function CommandItem({
  value,
  keywords = [],
  disabled = false,
  onSelect,
  className,
  children,
  ...props
}: CommandItemProps) {
  const command = useCommand("Command.Item");
  const group = useContext(GroupContext);
  const id = "kh-item" + useId().replace(/:/g, "");
  const node = useRef<HTMLDivElement>(null);
  const select = useRef(onSelect);
  select.current = onSelect;
  const { register, unregister } = command;
  const keywordKey = keywords.join("\u0000");
  useEffect(() => {
    register(id, {
      text: value ?? node.current?.textContent?.trim() ?? "",
      keywords: keywordKey ? keywordKey.split("\u0000") : [],
      disabled,
      group,
      onSelect: (v) => select.current?.(v),
    });
  }, [register, id, value, keywordKey, disabled, group, children]);
  useEffect(() => () => unregister(id), [unregister, id]);
  const active = command.activeId === id;
  return (
    <div
      ref={node}
      id={id}
      role="option"
      aria-selected={active}
      aria-disabled={disabled || undefined}
      data-slot="command-item"
      data-highlighted={active ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      hidden={Boolean(command.query) && !command.visible.has(id)}
      onPointerMove={() => !disabled && !active && command.setActive(id)}
      onClick={() => command.run(id)}
      className={cn(
        "kh-command-item relative flex min-h-touch-target cursor-pointer select-none items-center gap-2 rounded-lg px-3 py-1 text-start outline-none data-disabled:cursor-not-allowed data-disabled:line-through",
        className,
      )}
      {...props}
    >
      {typeof children === "string" ? highlight(children, command.query) : children}
    </div>
  );
}

export function CommandSeparator({ className, ...props }: ComponentPropsWithRef<"div">) {
  const command = useCommand("Command.Separator");
  if (command.query) return null;
  return (
    <div
      role="separator"
      className={cn("kh-dropdown-separator my-1", className)}
      {...props}
    />
  );
}

export function CommandShortcut({ className, ...props }: ComponentPropsWithRef<"span">) {
  return (
    <span
      dir="ltr"
      className={cn("ms-auto font-mono text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export function CommandFooter({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      className={cn(
        "kh-command-footer flex flex-wrap items-center gap-4 bg-muted px-4 py-2 text-sm text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export type CommandDialogProps = ComponentProps<typeof DialogPrimitive.Root> & {
  /** Accessible name of the dialog. */
  title: string;
  /** Opens the dialog with Ctrl or ⌘ plus this key, for example "k". */
  hotkey?: string;
  commandProps?: CommandProps;
  className?: string;
  portalContainer?: ComponentProps<typeof DialogPrimitive.Portal>["container"];
  dir?: "ltr" | "rtl";
};
/** Command inside a Dialog: the ⌘K palette. */
export function CommandDialog({
  title,
  hotkey,
  commandProps,
  className,
  portalContainer,
  dir,
  children,
  open: controlledOpen,
  defaultOpen,
  onOpenChange,
  ...props
}: CommandDialogProps) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen ?? false);
  const open = controlledOpen ?? ownOpen;
  const setOpen = useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setOwnOpen(next);
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange],
  );
  const direction = useDirection(dir);
  useEffect(() => {
    if (!hotkey) return;
    const listen = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === hotkey.toLowerCase()) {
        event.preventDefault();
        setOpen(!open);
      }
    };
    document.addEventListener("keydown", listen);
    return () => document.removeEventListener("keydown", listen);
  }, [hotkey, open, setOpen]);
  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen} {...props}>
      <DialogPrimitive.Portal container={portalContainer}>
        <DialogPrimitive.Overlay className="kh-dialog-overlay" />
        <DialogPrimitive.Content
          dir={direction}
          data-presentation="dialog"
          aria-describedby={undefined}
          className={cn(
            "kh-dialog kh-command-dialog rounded-paper shadow-dialog p-0",
            className,
          )}
        >
          <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
          <CommandRoot {...commandProps}>{children}</CommandRoot>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export const Command = Object.assign(CommandRoot, {
  Root: CommandRoot,
  Input: CommandInput,
  List: CommandList,
  Empty: CommandEmpty,
  Group: CommandGroup,
  Item: CommandItem,
  Separator: CommandSeparator,
  Shortcut: CommandShortcut,
  Footer: CommandFooter,
  Dialog: CommandDialog,
});
