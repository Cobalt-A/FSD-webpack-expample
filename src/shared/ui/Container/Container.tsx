import { classNames } from "@src/shared/lib/classNames";
import React, { FC, JSX } from "react";

import styles from "./Container.module.sass";

interface ContainerProps extends React.ComponentProps<"div"> {
  tag?: React.ElementType<any> & keyof JSX.IntrinsicElements;
}

export const Container: FC<ContainerProps> = ({ children, className, tag = "div", ...other }) => {
  const Tag = tag;

  return (
    <Tag {...other} className={classNames([styles["container"], className])}>
      {children}
    </Tag>
  );
};
