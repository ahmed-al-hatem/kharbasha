# Command · FR-134

```tsx
import { Command } from "@kharbasha/ui";

<Command.Dialog title="Command palette" hotkey="k">
  <Command.Input placeholder="Type a command or search…" />
  <Command.List>
    <Command.Group heading="Components">
      <Command.Item keywords={["modal"]} onSelect={open}>Dialog</Command.Item>
    </Command.Group>
    <Command.Empty />
  </Command.List>
</Command.Dialog>
```

| Part | Props | Notes |
| --- | --- | --- |
| Command | shouldFilter (true), loop (true), query, onQueryChange | Holds the search text and the active item |
| Command.Input | end, input props | A combobox field; arrows, Home, End and Enter drive the list |
| Command.List | aria-label | The listbox; it scrolls when long |
| Command.Group | heading | Hidden while none of its items match |
| Command.Item | value, keywords, disabled, onSelect | Text children get the marker on the matching part |
| Command.Empty | children | Shown while a search matches nothing; defaults to a translated "No results" |
| Command.Separator, Command.Shortcut, Command.Footer | Native props | The separator hides while searching |
| Command.Dialog | title, hotkey, open, onOpenChange, commandProps | Command inside a Dialog; Ctrl or ⌘ with `hotkey` opens it |

Search ignores case, Latin accents, Arabic short vowels and the alef, yeh and teh marbuta variants, and every word of the query must appear in the text or keywords. `normalizeText` and `matchesQuery` are exported for your own lists. Built in the kit on Radix Dialog, without `cmdk` (DECISIONS 25). The documentation site's search uses it.

Design approved 24 December 2026 (deferred designs, batch 3).
