import { ComponentProps } from "react";

import { classes } from "@/lib/utils/style";

import styles from "./AppFooter.module.scss";

export interface AppFooterProps extends ComponentProps<"footer"> {

}

const AppFooter = ({
  className, children,
  ...restProps
}: AppFooterProps) => {
  return (
    <footer className={classes(styles.footer, className)} {...restProps}>
      {children}
    </footer>
  );
};

export default AppFooter;
