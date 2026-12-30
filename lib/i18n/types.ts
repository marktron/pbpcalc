import type en from "./locales/en";

/** Every string on the site. English is the source; its shape is the type. */
export type Strings = typeof en.strings;

/**
 * One language. A file in lib/i18n/locales/ that default-exports one of these
 * is all a language needs: the route, the page title, the menu entry, the
 * hreflang links, the sitemap entry and the social image are derived from it.
 * See the README, "Adding a language".
 */
export interface LocaleFile {
  /**
   * BCP 47 tag: becomes <html lang> and hreflang. The route is the tag in
   * lower case (`zh-Hant` is served at /zh-hant/) and must match the file name.
   */
  code: string;
  /** The language's own name, for the language menu. */
  name: string;
  /** Open Graph locale, e.g. "pt_BR". */
  ogLocale: string;
  /**
   * Tag for day names and number formatting when it differs from `code`
   * (e.g. code "pt" formatted as "pt-BR").
   */
  intl?: string;
  /** More hreflang tags that should point at this page, e.g. ["hr", "bs"]. */
  alsoFor?: string[];
  /**
   * The writing system, when it is not Latin. Work Sans only has Latin, so
   * other scripts use the visitor's system font, and CJK and Thai get the
   * line-breaking and line-height they need (see app/globals.css).
   */
  script?: "cyrillic" | "greek" | "cjk" | "thai";
  /**
   * Inner SVG of the menu icon, drawn in a 60 x 40 box: a flag, or a neutral
   * badge for a language no single flag stands for. Write {id} wherever an
   * element id is needed.
   */
  flag: string;
  strings: Strings;
}
