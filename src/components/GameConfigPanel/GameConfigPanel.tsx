import { ComponentProps } from "react";

import { classes } from "@/lib/utils/style";

import styles from "./GameConfigPanel.module.scss";

export interface GameConfigPanelProps extends ComponentProps<"div"> {

}

const GameConfigPanel = ({
  className, children,
  ...restProps
}: GameConfigPanelProps) => {
  return (
    <div className={classes(styles.wrapper, className)} {...restProps}>

    </div>
  );
};

export default GameConfigPanel;
