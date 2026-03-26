import { ComponentProps } from "react";

import { Badge, Button, Input } from "@/lib/elements";
import { ArrowRightIcon } from "@/lib/svgs/icons";
import { classes } from "@/lib/utils/style";

import styles from "./GamePanel.module.scss";

export interface GamePanelProps extends ComponentProps<"div"> {
  words?: string[];
}

const GamePanel = ({
  words,
  className, children,
  ...restProps
}: GamePanelProps) => {
  return (
    <div className={classes(styles.wrapper, className)} {...restProps}>
      <Badge variant="muted" color="green" className={styles.timer}>{"01:00"}</Badge>
      <div className={styles.words}>
        <p className={styles.word}>{words?.[0]}</p>
        <p className={styles.word}>{words?.[1]}</p>
      </div>
      <Input className={styles.input} placeholder="Enter" />
      <Button className={styles.sendBtn} aria-label="Send">
        {/* {"Send"} */}
        <ArrowRightIcon />
      </Button>
    </div>
  );
};

export default GamePanel;
