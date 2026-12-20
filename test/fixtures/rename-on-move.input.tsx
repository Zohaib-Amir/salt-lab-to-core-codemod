import type { ComponentProps } from "react";
import { TabBar, TabListNext, TabNext, TabNextTrigger, TabsNext, type TabsNextProps } from "@salt-ds/lab";

type ItemProps = ComponentProps<typeof TabNext>;
export const first: ItemProps = { value: "a" };
// Property names are not references, so they keep the old name.
export const oldNames = { TabsNext: "TabsNext" };
export const oldName = oldNames.TabsNext;
export const registry = { TabsNext };

export function Sections({ items, ...props }: TabsNextProps & { items: string[] }) {
  return (
    <TabsNext {...props}>
      <TabBar>
        <TabListNext>
          {items.map((item) => (
            <TabNext value={item} key={item}>
              <TabNextTrigger>{item}</TabNextTrigger>
            </TabNext>
          ))}
        </TabListNext>
      </TabBar>
    </TabsNext>
  );
}
