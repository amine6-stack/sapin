import type { Metadata } from "next";
import { SITE_NAME } from "@/components/sites/abeto/siteConfig";

export const metadata: Metadata = {
  title: `Recover your access code · ${SITE_NAME}`,
};

export default function CodigoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
