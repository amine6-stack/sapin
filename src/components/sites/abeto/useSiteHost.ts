"use client";

import { useSyncExternalStore } from "react";
import { getSiteHost } from "./siteConfig";

const emptySubscribe = () => () => {};
const getServerHost = () => {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.NEXT_PUBLIC_VERCEL_URL?.trim()
      ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL.trim()}`
      : "");
  return raw ? raw.replace(/\/+$/, "").replace(/^https?:\/\//, "") : "localhost:3000";
};

export function useSiteHost(): string {
  return useSyncExternalStore(emptySubscribe, getSiteHost, getServerHost);
}
