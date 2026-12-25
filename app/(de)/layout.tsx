import type { ReactNode } from "react";
import SiteShell from "@/components/SiteShell";
import { pageMetadata } from "@/lib/metadata";
import "../globals.css";

export const metadata = pageMetadata("de");

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteShell locale="de">{children}</SiteShell>;
}
