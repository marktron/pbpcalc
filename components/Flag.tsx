import { useId } from "react";
import { localeFiles, type Locale } from "@/lib/i18n";

/**
 * A language's menu icon, drawn as SVG from the `flag` markup in its locale
 * file. Flag emoji are not used because Windows has no glyphs for them and
 * shows letter codes such as "DE" in their place.
 * Decorative: the language name always sits beside it or in the label.
 * Server-only: it reads every locale file, which must stay out of the
 * browser bundle.
 */
export default function Flag({ locale }: { locale: Locale }) {
  const id = useId();
  const markup = localeFiles[locale].flag.replaceAll("{id}", id);
  return (
    <svg
      className="flag"
      viewBox="0 0 60 40"
      width="21"
      height="14"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      data-flag={locale}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
