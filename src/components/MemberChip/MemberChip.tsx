import { ComponentProps } from "react";

import { Button } from "@/lib/elements";
import { CrossIcon } from "@/lib/svgs/icons";
import { classes } from "@/lib/utils/style";

import styles from "./MemberChip.module.scss";

export interface MemberChipProps extends ComponentProps<"div"> {
  data?: any;
  onRemove?: () => void;
  onPromote?: () => void;
}

const MemberChip = ({
  data, onPromote, onRemove,
  className, children,
  ...restProps
}: MemberChipProps) => {
  return (
    <div className={classes(styles.chip, className)} {...restProps}>
      <p>{data?.name}</p>
      {!!onPromote && (
        <Button
          variant="muted"
          className={styles.promoteBtn}
          aria-label="Make Owner"
          title="Make Owner"
          onClick={onPromote}
        >
          {"Owner"}
        </Button>
      )}
      {!!onRemove && (
        <Button
          variant="text"
          color="red"
          className={styles.removeBtn}
          aria-label="Remove Member"
          title="Remove Member"
          onClick={onRemove}
        >
          <CrossIcon />
        </Button>
      )}
      {children}
    </div>
  );
};

export default MemberChip;
