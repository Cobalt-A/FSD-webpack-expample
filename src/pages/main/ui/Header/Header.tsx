import ChevronIcon from "@src/shared/styles/icons/Chevron.svg";
import PencilIcon from "@src/shared/styles/icons/Pencil.svg";
import TrashIcon from "@src/shared/styles/icons/Trash.svg";
import { Button } from "@src/shared/ui/Button/Button";
import { Flex } from "@src/shared/ui/Flex/Flex";
import { Text } from "@src/shared/ui/Text/Text";
import React, { FC } from "react";

import * as styles from "./Header.module.sass";

export const Header: FC = () => {
  return (
    <Flex className={styles.container} justify="space-between" align="center">
      <Button className={styles["chevron-button"]} height={32} width={32} buttonType="icon">
        <ChevronIcon className={styles["chevron-button__icon"]} fontSize={20} />
      </Button>
      <Text fontWeight={500} lineHeight={"40px"} fontSize={28}>
        Eternal Rest Funeral Home
      </Text>
      <Flex gap={4}>
        <Button className={styles.button} height={32} width={32} buttonType="icon">
          <PencilIcon className={styles.pencil} fontSize={20} />
        </Button>
        <Button className={styles.button} height={32} width={32} buttonType="icon">
          <TrashIcon className={styles.trash} fontSize={23} />
        </Button>
      </Flex>
    </Flex>
  );
};
