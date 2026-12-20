import { Button } from "@salt-ds/core";
import type { ButtonProps } from "@salt-ds/core";
import { type RatingProps, Rating } from "@salt-ds/lab";
import type { TreeProps } from "@salt-ds/lab";

export const parts: [typeof Button, typeof Rating] = [Button, Rating];
export type Props = ButtonProps | RatingProps | TreeProps;
