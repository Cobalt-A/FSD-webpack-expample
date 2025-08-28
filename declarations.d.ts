declare module "*.module.sass" {
  const classes: { [key: string]: string };
  export = classes;
}
declare module "*.module.scss" {
  const classes: { [key: string]: string };
  export = classes;
}
declare module "*.sass" {
  const content: string;
  export default content;
}
declare module "*.scss" {
  const content: string;
  export default content;
}
declare module "*.svg" {
  import * as React from "react";

  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement> & { title?: string }>;

  export default ReactComponent;
}
