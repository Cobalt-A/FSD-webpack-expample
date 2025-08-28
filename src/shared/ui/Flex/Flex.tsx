import { classNames } from "@src/shared/lib/classNames";
import React, { FC, JSX } from "react";

import * as styles from "./Flex.module.sass";

interface FlexProps extends React.ComponentProps<"div"> {
  justify?: "center" | "flex-start" | "flex-end" | "space-between";
  align?: "center" | "flex-start" | "flex-end";
  direction?: "column" | "row";
  gap?: number;
  tag?: React.ElementType<React.ComponentProps<"div">> & keyof JSX.IntrinsicElements;
  width?: string | number;
  height?: string | number;
}

export const Flex: FC<FlexProps> = ({
  justify,
  align,
  direction,
  gap,
  tag = "div",
  children,
  width,
  height,
  className,
  style,
  ...props
}) => {
  const Tag = tag;

  return (
    <Tag
      {...props}
      style={{
        justifyContent: justify,
        alignItems: align,
        gap: gap,
        width: width,
        height: height,
        flexDirection: direction,
        ...style,
      }}
      className={classNames([styles.flex, className])}
    >
      {children}
    </Tag>
  );
};
