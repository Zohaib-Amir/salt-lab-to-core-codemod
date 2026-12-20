// Sample data: hand-written to exercise the codemod, not a real app.
import {
  TabBar,
  TabListNext,
  TabNext,
  TabNextPanel as Panel,
  TabNextTrigger,
  TabsNext,
  type TabsNextProps,
} from "@salt-ds/lab";

const tabs = ["Summary", "Details"];

export function ReportTabs(props: TabsNextProps) {
  return (
    <TabsNext defaultValue="Summary" {...props}>
      <TabBar>
        <TabListNext aria-label="Report sections">
          {tabs.map((label) => (
            <TabNext value={label} key={label}>
              <TabNextTrigger>{label}</TabNextTrigger>
            </TabNext>
          ))}
        </TabListNext>
      </TabBar>
      {tabs.map((label) => (
        <Panel value={label} key={label}>
          {label} content
        </Panel>
      ))}
    </TabsNext>
  );
}
