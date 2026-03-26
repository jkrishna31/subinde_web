import { ComponentProps } from "react";

import { Badge } from "@/lib/elements";
import { MedalIcon } from "@/lib/svgs/icons";
import { classes } from "@/lib/utils/style";

import styles from "./HistoryChip.module.scss";

export interface HistoryChipProps extends ComponentProps<"div"> {
  data?: any;
}

const HistoryChip = ({
  data,
  className, children,
  ...restProps
}: HistoryChipProps) => {
  return (
    <div className={classes(styles.chip, className)} {...restProps}>
      <MedalIcon className={styles.medal} />
      <p className={styles.name}>{data?.winner}</p>
      <Badge variant="outlined" className={styles.badge}>{"+"}{data.members - 1}</Badge>
      <time dateTime={data.datetime}>{"12:34"}</time>
      {children}
    </div>
  );
};

export default HistoryChip;
