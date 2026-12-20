// Sample data: hand-written to exercise the codemod, not a real app.
// Every lab import below needs a person: the codemod reports each one and leaves this file as is.
// Not part of sample-app/tsconfig.json, because it keeps failing until someone restructures it.
import {
  Breadcrumb,
  Breadcrumbs,
  DatePickerSinglePanel,
  MegaMenu,
  MegaMenuGroup,
  MegaMenuHeader,
  MegaMenuItem,
  MegaMenuItemContent,
  MegaMenuPanel,
  MegaMenuSection,
  MegaMenuTrigger,
} from "@salt-ds/lab";

export function LegacyNav() {
  return (
    <>
      <Breadcrumbs>
        <Breadcrumb href="/">Home</Breadcrumb>
      </Breadcrumbs>
      <MegaMenu>
        <MegaMenuTrigger>
          <button type="button">Products</button>
        </MegaMenuTrigger>
        <MegaMenuPanel aria-label="Products menu">
          <MegaMenuSection>
            <MegaMenuGroup>
              <MegaMenuHeader>Payments</MegaMenuHeader>
              <MegaMenuItem>
                <MegaMenuItemContent>Overview</MegaMenuItemContent>
              </MegaMenuItem>
            </MegaMenuGroup>
          </MegaMenuSection>
        </MegaMenuPanel>
      </MegaMenu>
      <DatePickerSinglePanel />
    </>
  );
}
