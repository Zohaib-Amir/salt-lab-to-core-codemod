// Every row comes from one entry in the @salt-ds/lab CHANGELOG (as published in 1.0.0-alpha.110).
//   lab/commit/line: the lab release, changeset commit and CHANGELOG.md line of the entry
//   core:            the @salt-ds/core release that added the names (from the core CHANGELOG)
//   last:            last lab release that exported the old names; they were checked against its
//                    type declarations (git tag @salt-ds/lab@<last>)
//   names:           "Old" moves unchanged, "Old>New" is renamed on the way

const REPO = "https://github.com/jpmorganchase/salt-ds";
const LAB_CHANGELOG = `${REPO}/blob/%40salt-ds/lab%401.0.0-alpha.110/packages/lab/CHANGELOG.md`;

const moves = [
  { key: "rating", lab: "1.0.0-alpha.91", commit: "2db14be", line: 701, core: "1.61.0", last: "1.0.0-alpha.90",
    to: "@salt-ds/core", names: "Rating RatingProps" },
  { key: "tabs", lab: "1.0.0-alpha.91", commit: "7ffd0fd", line: 700, core: "1.61.0", last: "1.0.0-alpha.90",
    to: "@salt-ds/core", srcDir: "tabs-next",
    names: "TabsNext>Tabs TabsNextProps>TabsProps TabNext>Tab TabNextProps>TabProps TabListNext>TabList " +
      "TabListNextProps>TabListProps TabNextAction>TabAction TabNextActionProps>TabActionProps " +
      "TabNextPanel>TabPanel TabNextPanelProps>TabPanelProps TabNextTrigger>TabTrigger " +
      "TabNextTriggerProps>TabTriggerProps TabBar TabBarProps" },
  { key: "side-panel", lab: "1.0.0-alpha.93", commit: "8980f01", line: 652, core: "1.62.0", last: "1.0.0-alpha.92",
    to: "@salt-ds/core",
    names: "SidePanel SidePanelProps SidePanelProvider SidePanelProviderProps SidePanelTrigger " +
      "SidePanelTriggerProps SidePanelTriggerExtraProps SidePanelTriggerPropsResult SidePanelCloseButton " +
      "SidePanelHeader SidePanelHeaderProps SidePanelTitle SidePanelTitleProps SidePanelContent " +
      "SidePanelContentProps SidePanelValue useSidePanel" },
  { key: "tree", lab: "1.0.0-alpha.94", commit: "fcf295b", line: 548, core: "1.63.0", last: "1.0.0-alpha.93",
    to: "@salt-ds/core",
    names: "Tree TreeProps TreeNode TreeNodeProps TreeNodeTrigger TreeNodeTriggerProps TreeNodeLabel TreeNodeLabelProps" },
  { key: "dates", lab: "1.0.0-alpha.95", commit: "8687aa7", line: 469, core: null, last: "1.0.0-alpha.94",
    to: "@salt-ds/date-components",
    names: "Calendar CalendarBaseProps CalendarDayProps CalendarGrid CalendarGridProps " +
      "CalendarMultiselectOffsetProps CalendarMultiselectRangeProps CalendarMultiselectSingleProps " +
      "CalendarNavigation CalendarNavigationProps CalendarOffsetProps CalendarProps CalendarRangeProps " +
      "CalendarSingleProps CalendarWeekHeader CalendarWeekHeaderProps CreateAnnouncement DateInputRange " +
      "DateInputRangeDetails DateInputRangeProps DateInputRangeValue DateInputSingle DateInputSingleDetails " +
      "DateInputSingleProps DateParserField DatePicker DatePickerActions DatePickerHelperText " +
      "DatePickerOverlay DatePickerOverlayProvider DatePickerRangeGridPanel DatePickerRangeInput " +
      "DatePickerRangePanel DatePickerSingleGridPanel DatePickerSingleInput DatePickerTrigger " +
      "DateRangeSelection DayStatus LocalizationProvider LocalizationProviderContext " +
      "LocalizationProviderProps LocalizationProviderValue SelectionVariant SingleDateSelection " +
      "UseCalendarMultiselectOffsetProps UseCalendarMultiselectRangeProps UseCalendarMultiselectSingleProps " +
      "UseCalendarOffsetProps UseCalendarProps UseCalendarRangeProps UseCalendarReturn " +
      "UseCalendarSelectionBaseProps UseCalendarSelectionMultiselectOffsetProps " +
      "UseCalendarSelectionMultiselectRangeProps UseCalendarSelectionMultiselectSingleProps " +
      "UseCalendarSelectionOffsetProps UseCalendarSelectionProps UseCalendarSelectionRangeProps " +
      "UseCalendarSelectionSingleProps UseCalendarSingleProps isDateRangeSelection renderCalendarDayProps " +
      "useCalendar useCalendarDay useCalendarDayProps useCalendarSelection useCalendarSelectionDay " +
      "useDatePickerContext useDatePickerOverlay useDateSelectionAnnouncer useLocalization" },
  { key: "toolbar", lab: "1.0.0-alpha.97", commit: "2516755", line: 375, core: "1.65.0", last: "1.0.0-alpha.96",
    to: "@salt-ds/core", srcDir: "toolbar-next",
    names: "ToolbarNext>Toolbar ToolbarNextProps>ToolbarProps ToolbarContentNext>ToolbarContent " +
      "ToolbarContentNextProps>ToolbarContentProps TooltrayNext>Tooltray TooltrayNextProps>TooltrayProps" },
  { key: "mega-menu", lab: "1.0.0-alpha.98", commit: "f9f9b8e", line: 364, core: "1.66.0", last: "1.0.0-alpha.97",
    to: "@salt-ds/core",
    names: "MegaMenu MegaMenuProps MegaMenuPlacement MegaMenuTrigger MegaMenuTriggerProps MegaMenuPanel " +
      "MegaMenuPanelProps MegaMenuContent MegaMenuContentProps MegaMenuGroups MegaMenuGroupsProps " +
      "MegaMenuGroup MegaMenuGroupProps MegaMenuGroupHeading MegaMenuGroupHeadingProps MegaMenuList " +
      "MegaMenuListProps MegaMenuListItem MegaMenuListItemProps MegaMenuActions MegaMenuActionsProps " +
      "MegaMenuAside MegaMenuAsideProps" },
  { key: "breadcrumbs", lab: "1.0.0-alpha.102", commit: "b573303", line: 302, core: "1.69.0", last: "1.0.0-alpha.101",
    to: "@salt-ds/core", srcDir: "breadcrumbs-next",
    names: "BreadcrumbsNext>Breadcrumbs BreadcrumbsNextProps>BreadcrumbsProps BreadcrumbNext>Breadcrumb " +
      "BreadcrumbNextProps>BreadcrumbProps BreadcrumbNextTrigger>BreadcrumbTrigger " +
      "BreadcrumbNextTriggerProps>BreadcrumbTriggerProps BreadcrumbNextLabel>BreadcrumbLabel " +
      "BreadcrumbNextLabelProps>BreadcrumbLabelProps" },
  { key: "link-button", lab: "1.0.0-alpha.104", commit: "5da6723", line: 246, core: "1.71.0", last: "1.0.0-alpha.103",
    to: "@salt-ds/core", names: "LinkButton LinkButtonProps" },
  { key: "on-solid-button", lab: "1.0.0-alpha.106", commit: "602ddb5", line: 134, core: "1.73.0", last: "1.0.0-alpha.105",
    to: "@salt-ds/core", names: "OnSolidButton OnSolidButtonProps" },
  { key: "system-status", lab: "1.0.0-alpha.110", commit: "6fc1a4b", line: 7, core: "1.77.0", last: "1.0.0-alpha.109",
    to: "@salt-ds/core", names: "SystemStatus SystemStatusProps SystemStatusContent SystemStatusActions" },
];

// Reported with file:line, never rewritten. `holds` keeps that move group in lab for the whole file.
const reviews = [
  { key: "legacy-breadcrumbs", lab: "1.0.0-alpha.102", commit: "b573303", line: 304, last: "1.0.0-alpha.101",
    names: "Breadcrumbs Breadcrumb BreadcrumbsProps BreadcrumbProps",
    note: "legacy lab Breadcrumbs was removed; core Breadcrumbs is the former BreadcrumbsNext with a different API" },
  { key: "mega-menu-alpha95", lab: "1.0.0-alpha.95", commit: "8043fee", noCommitPage: true, line: 438, last: "1.0.0-alpha.94",
    holds: "mega-menu", names: "MegaMenuSection MegaMenuSectionProps MegaMenuItemContent MegaMenuItemContentProps",
    note: "pre-alpha.95 MegaMenu: MegaMenuSection became MegaMenuGroups and MegaMenuItemContent was removed" },
  { key: "mega-menu-alpha96", lab: "1.0.0-alpha.96", commit: "248982a", line: 391, last: "1.0.0-alpha.95",
    holds: "mega-menu",
    names: "MegaMenuHeader MegaMenuHeaderProps MegaMenuItem MegaMenuItemProps MegaMenuSupportingContent " +
      "MegaMenuSupportingContentProps MegaMenuSupportingActions MegaMenuSupportingActionsProps",
    note: "pre-alpha.96 MegaMenu: items now go in MegaMenuList, groups in MegaMenuContent, and parts were renamed" },
  { key: "date-single-panel", lab: "1.0.0-alpha.90", commit: "5d4de6f", line: 724, last: "1.0.0-alpha.89",
    names: "DatePickerSinglePanel",
    note: "removed; use DatePickerSingleGridPanel from @salt-ds/date-components and check its props" },
  { key: "toolbar-types", lab: "1.0.0-alpha.97", commit: "2516755", line: 375, last: "1.0.0-alpha.96",
    names: "ToolbarContentNextPosition TooltrayNextOverflowMode",
    note: 'core exports no equivalent type; use ToolbarContentProps["position"] or TooltrayProps["overflowMode"]' },
];

const parse = (row) => row.names.split(/\s+/).map((n) => n.split(">")).map(([from, to]) => [from, to || from]);
const changelogUrl = (row) => `${LAB_CHANGELOG}#L${row.line}`;
const commitUrl = (row) => `${REPO}/commit/${row.commit}`;
const sourceUrl = (row) => `${REPO}/tree/%40salt-ds/lab%40${row.last}/packages/lab/src${row.srcDir ? `/${row.srcDir}` : ""}`;

module.exports = { moves, reviews, parse, changelogUrl, commitUrl, sourceUrl };
