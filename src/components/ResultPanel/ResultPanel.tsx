import { ComponentProps, CSSProperties } from "react";

import { Badge, Button } from "@/lib/elements";
import { classes } from "@/lib/utils/style";

import styles from "./ResultPanel.module.scss";

const getRankClass = (rank: number) => {
  if (rank === 1) return styles.first;
  if (rank === 2) return styles.second;
  if (rank === 3) return styles.third;
  return "";
};

export interface ResultPanelProps extends ComponentProps<"div"> {
  words?: string[];
  result?: any[];
  onNewGame?: () => void;
}

const ResultPanel = ({
  words, result, onNewGame,
  className, children,
  ...restProps
}: ResultPanelProps) => {
  return (
    <div className={classes(styles.wrapper, className)} {...restProps}>
      <h3>{"Result"}</h3>

      <div className={styles.words}>
        <Badge<"p"> as="p" variant="muted" color="red" className={styles.word}>{words?.[0]}</Badge>
        <Badge<"p"> as="p" variant="muted" color="blue" className={styles.word}>{words?.[1]}</Badge>
      </div>

      <div className={styles.entries}>
        {result?.map((item: any, index) => {
          return (
            <div
              key={item.id}
              className={styles.itemWrapper}
              style={{ "--delay": `${(result.length - index) * 100}ms` } as CSSProperties}
            >
              <div className={classes(styles.item, getRankClass(index + 1))}>
                <p className={styles.rank}>{index + 1}</p>
                <p className={styles.name}>{item.name}</p>
                <p className={styles.score}>{item.score}</p>
              </div>
              <p className={styles.value}>
                <span>{item.input}</span>
              </p>
            </div>
          );
        })}
      </div>

      {!!onNewGame && (
        <Button className={styles.newGameBtn} onClick={onNewGame}>
          {"New Game"}
        </Button>
      )}
    </div>
  );
};

export default ResultPanel;
