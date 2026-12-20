import { Breadcrumb, Breadcrumbs, type BreadcrumbsProps } from "@salt-ds/core";

export const Trail = (props: BreadcrumbsProps) => (
  <Breadcrumbs {...props}>
    <Breadcrumb href="/">Home</Breadcrumb>
  </Breadcrumbs>
);
