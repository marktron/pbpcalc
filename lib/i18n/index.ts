import type { Locale } from "@/lib/format";
import { en, type Strings } from "./en";
import { fr } from "./fr";

export type { Strings };

export const strings: Record<Locale, Strings> = { en, fr };

export const localePath: Record<Locale, string> = { en: "/", fr: "/fr/" };
