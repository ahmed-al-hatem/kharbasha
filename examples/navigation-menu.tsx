"use client";
import { NavigationMenu } from "../packages/ui/src/components/navigation-menu";
export default function NavigationMenuExample() {
  return (
    <div className="grid gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <NavigationMenu
          aria-label={`Notebook ${size}`}
          key={size}
          size={size}
          variant={size === "md" ? "note" : "paper"}
        >
          <NavigationMenu.List>
            <NavigationMenu.Item>
              <NavigationMenu.Link href="/" active>
                Home
              </NavigationMenu.Link>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavigationMenu.Trigger disabled={size === "sm"}>
                Explore
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <NavigationMenu.Link href="#details">Notes</NavigationMenu.Link>
                <NavigationMenu.Link href="#examples">
                  Sketches
                </NavigationMenu.Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          </NavigationMenu.List>
        </NavigationMenu>
      ))}
    </div>
  );
}
