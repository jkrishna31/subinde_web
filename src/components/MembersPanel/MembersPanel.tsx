"use client";

import { ComponentProps } from "react";

import { MemberChip } from "@/components/MemberChip";
import { Panel } from "@/components/Panel";
import { classes } from "@/lib/utils/style";

import styles from "./MembersPanel.module.scss";

export interface MembersPanelProps extends ComponentProps<"div"> {
  members?: any[];
}

const MembersPanel = ({
  members,
  className, children,
  ...restProps
}: MembersPanelProps) => {
  return (
    <Panel
      className={classes(styles.members, className)}
      title="Members"
      {...restProps}
    >
      <ul className={styles.entries}>
        {members?.map((item: any) => {
          return (
            <li key={item.id} className={styles.member}>
              <MemberChip data={item} onRemove={() => { }} onPromote={() => { }} />
            </li>
          );
        })}
      </ul>
    </Panel>
  );
};

export default MembersPanel;
