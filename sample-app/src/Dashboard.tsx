// Sample data: hand-written to exercise the codemod, not a real app.
import { Avatar, StackLayout } from "@salt-ds/core";
import {
  AvatarGroup,
  LinkButton,
  OnSolidButton,
  Rating,
  SystemStatus,
  SystemStatusActions,
  SystemStatusContent,
  type SystemStatusProps,
  Tree,
  TreeNode,
  TreeNodeLabel,
  TreeNodeTrigger,
} from "@salt-ds/lab";
import type { RatingProps } from "@salt-ds/lab";

const maintenance: SystemStatusProps["status"] = "warning";
const score: RatingProps["value"] = 4;

export function Dashboard() {
  return (
    <StackLayout>
      <SystemStatus status={maintenance}>
        <SystemStatusContent>Planned maintenance on Saturday.</SystemStatusContent>
        <SystemStatusActions>
          <OnSolidButton>Dismiss</OnSolidButton>
        </SystemStatusActions>
      </SystemStatus>
      <AvatarGroup aria-label="Team">
        <Avatar name="Sample User" />
      </AvatarGroup>
      <Rating value={score} />
      <Tree aria-label="Reports">
        <TreeNode value="monthly">
          <TreeNodeTrigger>
            <TreeNodeLabel>Monthly</TreeNodeLabel>
          </TreeNodeTrigger>
        </TreeNode>
      </Tree>
      <LinkButton href="/reports">All reports</LinkButton>
    </StackLayout>
  );
}
