import { BreadcrumbNext, BreadcrumbsNext, type BreadcrumbsNextProps } from "@salt-ds/lab";

export const Trail = (props: BreadcrumbsNextProps) => (
  <BreadcrumbsNext {...props}>
    <BreadcrumbNext href="/">Home</BreadcrumbNext>
  </BreadcrumbsNext>
);
