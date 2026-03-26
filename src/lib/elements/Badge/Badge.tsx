import { ElementType } from "react";

import { Button } from "@/lib/elements/Button";
import { CrossIcon } from "@/lib/svgs/icons";
import { PolymorphicComponentProps } from "@/lib/types/props";
import { classes } from "@/lib/utils/style";

import styles from "./Badge.module.scss";

// export type BadgeProps<T extends ElementType> = {
//   as?: T;
//   variant?: "solid" | "outlined" | "muted";
//   color?: "red" | "orange" | "yellow" | "green" | "blue" | "purple" | "pink";
// } & ComponentProps<T>;

export type BadgeProps<T extends ElementType> = PolymorphicComponentProps<T, {
  float?: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right" | "left-center" | "right-center";
  variant?: "solid" | "outlined" | "muted";
  color?: "red" | "orange" | "yellow" | "green" | "blue" | "purple" | "pink";
  animate?: "ripple";
  onCancel?: () => void;
}>;

const Badge = <T extends ElementType = "div">({
  as,
  variant, color, onCancel, float, animate,
  className, children,
  ...restProps
}: BadgeProps<T>) => {
  const Element = as || "div";

  return (
    <Element
      data-variant={variant}
      data-color={color}
      data-float={float}
      data-animate={animate}
      className={classes(styles.badge, className)}
      {...restProps}
    >
      {children}
      {!!onCancel && (
        <Button variant="text">
          <CrossIcon />
        </Button>
      )}
    </Element>
  );
};

export default Badge;
