import type { Metadata, Viewport } from "next";
import { SITE_NAME, getSiteOrigin } from "@/components/sites/abeto/siteConfig";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteOrigin()),
  title: `${SITE_NAME}: a tree your friends fill with gifts`,
  description:
    "Make your tree, share the link and let your friends leave you gifts with messages. They open them on December 25.",
  applicationName: SITE_NAME,
  icons: {
    icon: "/sites/abeto/icon.svg",
    apple: "/sites/abeto/apple-touch-icon.png",
  },
  openGraph: {
    title: `${SITE_NAME}: a tree your friends fill with gifts`,
    description:
      "Make your tree, share the link and let your friends leave you gifts with messages. They open them on December 25.",
    siteName: SITE_NAME,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#DEDFDA",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
