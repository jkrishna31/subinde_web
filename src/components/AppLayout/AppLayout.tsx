import { ComponentProps } from "react";

import { AppHeader } from "@/components/AppHeader";

export interface AppLayoutProps extends ComponentProps<"div"> {

}

const AppLayout = ({
  children,
  ...restProps
}: AppLayoutProps) => {
  return (
    <div {...restProps}>
      <AppHeader />
      {children}
    </div>
  );
};

export default AppLayout;
