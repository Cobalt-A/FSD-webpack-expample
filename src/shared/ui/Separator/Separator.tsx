import { classNames } from "@src/shared/lib/classNames";
import React, { FC, JSX } from "react";

import * as styles from "./Separator.module.sass";

interface SeparatorProps extends React.ComponentProps<"div"> {
  tag?: React.ElementType<React.ComponentProps<"div">> & keyof JSX.IntrinsicElements;
  color?: "gray-125" | "gray-100";
}

export const Separator: FC<SeparatorProps> = ({ tag = "div", className, color, ...props }) => {
  const Tag = tag;

  return (
    <Tag
      className={classNames([styles.separator, styles[`separator_${color}`], className])}
      {...props}
    />
  );
};
