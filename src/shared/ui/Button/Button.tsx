import { classNames } from "@src/shared/lib/classNames";
import React, { FC, JSX } from "react";

import * as styles from "./Button.module.sass";

interface ButtonProps extends React.ComponentProps<"button"> {
  tag?: React.ElementType<React.ComponentProps<"button">> & keyof JSX.IntrinsicElements;
  buttonType?: "filled" | "outline" | "flattened" | "icon";
  padding?: number;
  width?: number;
  height?: number;
}

export const Button: FC<ButtonProps> = ({
  tag = "button",
  buttonType,
  children,
  className,
  padding,
  width,
  height,
  ...props
}) => {
  const Tag = tag;

  return (
    <Tag
      {...props}
      className={classNames([className, styles["button"], styles[`button_${buttonType}`]])}
      style={{ padding, width, height }}
    >
      {children}
    </Tag>
  );
};
