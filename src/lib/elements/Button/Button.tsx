import { ComponentProps } from "react";

import { classes } from "@/lib/utils/style";

import styles from "./Button.module.scss";

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: "solid" | "outlined" | "muted" | "text";
  color?: "red" | "orange" | "yellow" | "green" | "blue" | "purple" | "pink";
}

const Button = ({
  variant = "solid", color,
  className, children,
  ...restProps
}: ButtonProps) => {
  return (
    <button
      data-variant={variant}
      data-color={color}
      className={classes(styles.btn, styles[variant], className)}
      {...restProps}
    >
      {children}
    </button>
  );
};

export default Button;
