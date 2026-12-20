// Sample data: hand-written to exercise the codemod, not a real app.
// Lab still exports the legacy Toolbar and Tooltray, so ToolbarNext cannot simply become Toolbar here.
import { Button } from "@salt-ds/core";
import { Toolbar, ToolbarNext, Tooltray, TooltrayNext } from "@salt-ds/lab";

export function ClashExample() {
  return (
    <>
      <Toolbar>
        <Tooltray>
          <Button>Legacy action</Button>
        </Tooltray>
      </Toolbar>
      <ToolbarNext aria-label="Data controls">
        <TooltrayNext>
          <Button>Export</Button>
        </TooltrayNext>
      </ToolbarNext>
    </>
  );
}
