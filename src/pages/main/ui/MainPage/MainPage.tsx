import { Flex } from "@src/shared/ui/Flex/Flex";
import { Layout } from "@src/widgets/layout/ui/Layout/Layout";
import React, { FC } from "react";

import { Header } from "../Header/Header";
import * as styles from "./MainPage.module.sass";

export const MainPage: FC = () => {
  return (
    <Layout>
      <Flex gap={32} className={styles.container} direction="column">
        <Header />
        <Flex gap={16}></Flex>
      </Flex>
    </Layout>
  );
};
