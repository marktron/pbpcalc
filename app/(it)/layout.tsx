import type { ReactNode } from "react";
import SiteShell from "@/components/SiteShell";
import { pageMetadata } from "@/lib/metadata";
import "../globals.css";

export const metadata = pageMetadata("it");

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteShell locale="it">{children}</SiteShell>;
}
