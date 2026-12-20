import { Button, Rating, type RatingProps } from "@salt-ds/core";
import type { ButtonProps, TreeProps } from "@salt-ds/core";

export const parts: [typeof Button, typeof Rating] = [Button, Rating];
export type Props = ButtonProps | RatingProps | TreeProps;
