"use client";

import Link from "next/link";
import { ComponentProps } from "react";

import { edges, SOURCE_CODE } from "@/lib/constants/general";
import { Header } from "@/lib/elements/Header";
import AppLogo from "@/lib/svgs/logos/AppLogo";
import GithubLogo from "@/lib/svgs/logos/GithubLogo";
import { classes } from "@/lib/utils/style";
import { useScrollDir } from "@/stores/useScrollStore";

import styles from "./AppHeader.module.scss";

export interface AppHeaderProps extends ComponentProps<"header"> { }

const AppHeader = ({
  className, children,
  ...restProps
}: AppHeaderProps) => {
  const scrollDir = useScrollDir();

  return (
    <Header
      visible={scrollDir === edges.TOP}
      className={classes(styles.header, className)}
      {...restProps}
    >
      <div className={styles.wrapper}>
        <Link href="/" className={styles.logo_container} title="Letgus" aria-label="App Logo (Letgus)">
          <AppLogo className={styles.app_logo} />
        </Link>
        <Link href={SOURCE_CODE} className={styles.github} title="Letgus Github" aria-label="Letgus Github">
          <GithubLogo />
        </Link>
        {/* tood: signin */}
      </div>
    </Header>
  );
};

export default AppHeader;
