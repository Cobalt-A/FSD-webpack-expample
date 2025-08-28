import { Flex } from "@src/shared/ui/Flex/Flex";
import React, { FC } from "react";

import { SidePanel } from "../SidePanel/SidePanel";
import * as styles from "./Layout.module.sass";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: FC<LayoutProps> = ({ children }) => {
  return (
    <Flex className={styles.layout}>
      <SidePanel />
      <Flex width={"100%"} height={"100%"} justify="center">
        <Flex width={"640px"} direction="column">
          {children}
        </Flex>
      </Flex>
    </Flex>
  );
};
