import { AppLayout } from "@/components/AppLayout";
import { ClientSetup } from "@/lib/managers";

function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppLayout>
      {children}
      <ClientSetup />
    </AppLayout>
  );
}

export default Layout;
