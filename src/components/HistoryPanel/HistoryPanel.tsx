import { ComponentProps } from "react";

import { HistoryChip } from "@/components/HistoryChip";
import { Panel } from "@/components/Panel";
import { ChevronRightIcon } from "@/lib/svgs/icons";
import { classes } from "@/lib/utils/style";

import styles from "./HistoryPanel.module.scss";

export interface HistoryPanelProps extends ComponentProps<"div"> {
  history?: any[];
}

const HistoryPanel = ({
  history,
  className, children,
  ...restProps
}: HistoryPanelProps) => {
  return (
    <Panel
      className={classes(styles.history, className)}
      title="History"
      {...restProps}
    >
      <ul className={styles.entries}>
        {history?.map((item: any) => {
          return (
            <li key={item.id}>
              <HistoryChip data={item} className={styles.item}>
                <ChevronRightIcon className={styles.expandIcon} />
              </HistoryChip>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
};

export default HistoryPanel;
