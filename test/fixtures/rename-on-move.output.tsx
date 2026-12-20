import type { ComponentProps } from "react";
import { Tab, TabBar, TabList, Tabs, type TabsProps, TabTrigger } from "@salt-ds/core";

type ItemProps = ComponentProps<typeof Tab>;
export const first: ItemProps = { value: "a" };
// Property names are not references, so they keep the old name.
export const oldNames = { TabsNext: "TabsNext" };
export const oldName = oldNames.TabsNext;
export const registry = { TabsNext: Tabs };

export function Sections({ items, ...props }: TabsProps & { items: string[] }) {
  return (
    <Tabs {...props}>
      <TabBar>
        <TabList>
          {items.map((item) => (
            <Tab value={item} key={item}>
              <TabTrigger>{item}</TabTrigger>
            </Tab>
          ))}
        </TabList>
      </TabBar>
    </Tabs>
  );
}
