import type { ReactNode } from "react";
import SiteShell from "@/components/SiteShell";
import { pageMetadata } from "@/lib/metadata";
import "../globals.css";

export const metadata = pageMetadata("es");

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteShell locale="es">{children}</SiteShell>;
}
