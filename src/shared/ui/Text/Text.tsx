import { classNames } from "@src/shared/lib/classNames";
import React, { FC, JSX } from "react";

import * as styles from "./Text.module.sass";

interface TextProps extends React.ComponentProps<"p"> {
  lineHeight?: number | string;
  fontSize?: string | number;
  fontWeight?: 400 | 500 | 600 | 700;
  font?: string;
  letterSpacing?: number | string;
  color?: "black" | "grey-400" | "gray-150";
  textAlign?: "center" | "left" | "right";
  tag?: React.ElementType<React.ComponentProps<"p">> & keyof JSX.IntrinsicElements;
}

export const Text: FC<TextProps> = ({
  lineHeight = "auto",
  fontSize,
  fontWeight,
  letterSpacing,
  color,
  textAlign,
  tag = "p",
  children,
  className,
  ...props
}) => {
  const Tag = tag;

  return (
    <Tag
      {...props}
      style={{ lineHeight: lineHeight, fontSize, fontWeight, letterSpacing, color, textAlign }}
      className={classNames([className, styles.text, styles[`text_${color}`]])}
    >
      {children}
    </Tag>
  );
};
