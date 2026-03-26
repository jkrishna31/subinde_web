import { ComponentProps } from "react";

import { classes } from "@/lib/utils/style";

import styles from "./Panel.module.scss";

export interface PanelProps extends ComponentProps<"div"> {

}

const Panel = ({
  title,
  className, children,
  ...restProps
}: PanelProps) => {
  return (
    <div className={classes(styles.panel, className)} {...restProps}>
      <div className={styles.header}>
        <h3>{title}</h3>
      </div>
      {children}
    </div>
  );
};

export default Panel;
