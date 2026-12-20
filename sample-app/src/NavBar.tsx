// Sample data: hand-written to exercise the codemod, not a real app.
import {
  BreadcrumbNext,
  BreadcrumbsNext,
  MegaMenu,
  MegaMenuContent,
  MegaMenuGroup,
  MegaMenuGroupHeading,
  MegaMenuGroups,
  MegaMenuList,
  MegaMenuListItem,
  MegaMenuPanel,
  MegaMenuTrigger,
  SidePanel,
  SidePanelProvider,
} from "@salt-ds/lab";
import { NavigationItem } from "@salt-ds/core";

export function NavBar() {
  return (
    <SidePanelProvider>
      <MegaMenu>
        <MegaMenuTrigger>
          <NavigationItem>Products</NavigationItem>
        </MegaMenuTrigger>
        <MegaMenuPanel aria-label="Products menu">
          <MegaMenuContent>
            <MegaMenuGroups>
              <MegaMenuGroup>
                <MegaMenuGroupHeading>Payments</MegaMenuGroupHeading>
                <MegaMenuList>
                  <MegaMenuListItem href="/payments">Overview</MegaMenuListItem>
                </MegaMenuList>
              </MegaMenuGroup>
            </MegaMenuGroups>
          </MegaMenuContent>
        </MegaMenuPanel>
      </MegaMenu>
      <BreadcrumbsNext>
        <BreadcrumbNext href="/">Home</BreadcrumbNext>
      </BreadcrumbsNext>
      <SidePanel>Filters</SidePanel>
    </SidePanelProvider>
  );
}
