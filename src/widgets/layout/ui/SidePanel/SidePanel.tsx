import AccountIcon from "@src/shared/styles/icons/Account.svg";
import BriefCaseIcon from "@src/shared/styles/icons/Briefcase.svg";
import ContractorsIcon from "@src/shared/styles/icons/Contractor.svg";
import LogoIcon from "@src/shared/styles/icons/Oaktreelogo.svg";
import SearchIcon from "@src/shared/styles/icons/Search.svg";
import SettingsIcon from "@src/shared/styles/icons/Settings.svg";
import SignOutIcon from "@src/shared/styles/icons/SignOut.svg";
import { Button } from "@src/shared/ui/Button/Button";
import { Flex } from "@src/shared/ui/Flex/Flex";
import { Separator } from "@src/shared/ui/Separator/Separator";
import { Text } from "@src/shared/ui/Text/Text";
import React, { FC } from "react";

import * as styles from "./SidePanel.module.sass";

export const SidePanel: FC = () => {
  return (
    <Flex className={styles["nav"]} tag={"nav"}>
      <Flex className={styles["menu"]} justify="space-between" align="center" direction="column">
        <Flex align="center" direction="column" gap={20}>
          <Flex align="center" justify="center">
            <Button className={styles["logo"]} padding={0} buttonType="icon">
              <LogoIcon fontSize={36} />
            </Button>
          </Flex>
          <Flex align="center" justify="center">
            <Button width={36} height={36} padding={8} buttonType="filled">
              <BriefCaseIcon fontSize={24} />
            </Button>
          </Flex>
          <Flex align="center" justify="center">
            <Button width={36} height={36} padding={8} buttonType="filled">
              <SearchIcon fontSize={24} />
            </Button>
          </Flex>
        </Flex>
        <Flex align="center" direction="column" gap={20}>
          <Flex align="center" justify="center">
            <div className={styles["menu__separator"]}></div>
          </Flex>
          <Flex align="center" justify="center">
            <Button width={36} height={36} padding={8} buttonType="filled">
              <SettingsIcon fontSize={24} />
            </Button>
          </Flex>
          <Flex align="center" justify="center">
            <Button width={36} height={36} padding={8} buttonType="filled">
              <SignOutIcon fontSize={24} />
            </Button>
          </Flex>
        </Flex>
      </Flex>
      <Flex direction="column" justify="space-between" className={styles["second-menu"]}>
        <Flex direction="column" gap={20}>
          <Flex direction="column">
            <Text letterSpacing={0.3} fontWeight={700} fontSize={14} lineHeight={"24px"}>
              Oak Tree Cemetery
            </Text>
            <Text letterSpacing={0.24} fontSize={11} lineHeight={"16px"}>
              Process Manager
            </Text>
          </Flex>

          <Separator />

          <Flex gap={12} direction="column">
            <Button className={styles["second-menu-button"]} buttonType="filled">
              <Flex
                style={{ top: 12, left: 12 }}
                className={styles["second-menu-button__content-icon"]}
              >
                <BriefCaseIcon fontSize={14.5} />
              </Flex>
              Organizations
            </Button>
            <Button className={styles["second-menu-button"]} buttonType="outline">
              <Flex className={styles["second-menu-button__content-icon"]}>
                <ContractorsIcon />
              </Flex>
              Contractors
            </Button>
            <Button className={styles["second-menu-button"]} buttonType="outline">
              <Flex className={styles["second-menu-button__content-icon"]}>
                <AccountIcon />
              </Flex>
              Clients
            </Button>
          </Flex>
        </Flex>
        <Text
          color="gray-150"
          textAlign="center"
          letterSpacing={0.24}
          fontSize={11}
          lineHeight={"16px"}
        >
          All Funeral Services © 2015-2025
        </Text>
      </Flex>
    </Flex>
  );
};
