import { ComponentProps } from "react";

import { classes } from "@/lib/utils/style";

import styles from "./Input.module.scss";

export interface InputProps extends ComponentProps<"input"> {

}

const Input = ({
  className,
  ...restProps
}: InputProps) => {
  return (
    <input
      className={classes(styles.input, className)}
      {...restProps}
    />
  );
};

export default Input;
