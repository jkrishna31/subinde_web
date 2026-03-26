import "./globals.scss";

import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";

import { APPNAME } from "@/lib/constants/general";
import { FrontendObservability } from "@/lib/managers";

export const metadata: Metadata = {
  title: APPNAME,
  description: APPNAME,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <GoogleAnalytics gaId="" />
      <body>
        <FrontendObservability />
        {children}
      </body>
      <SpeedInsights />
      <Analytics />
      <GoogleTagManager gtmId="" />
    </html>
  );
}
