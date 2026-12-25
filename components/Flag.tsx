import { useId } from "react";
import type { Locale } from "@/lib/format";

/**
 * Country flags drawn as SVG. Flag emoji are not used because Windows has no
 * glyphs for them and shows letter codes such as "DE" in their place.
 * Decorative: the language name always sits beside it or in the label.
 */
export default function Flag({ locale }: { locale: Locale }) {
  const clip = useId();
  return (
    <svg
      className="flag"
      viewBox="0 0 60 40"
      width="21"
      height="14"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      data-flag={locale}
    >
      {locale === "en" && (
        // The Union Flag is 2:1; it is scaled to fill the 3:2 frame.
        <g transform="scale(1 1.3333)">
          <clipPath id={clip}>
            <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
          </clipPath>
          <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
          <path
            d="M0,0 L60,30 M60,0 L0,30"
            clipPath={`url(#${clip})`}
            stroke="#c8102e"
            strokeWidth="4"
          />
          <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
          <path d="M30,0 v30 M0,15 h60" stroke="#c8102e" strokeWidth="6" />
        </g>
      )}
      {locale === "fr" && (
        <>
          <rect width="20" height="40" fill="#0055a4" />
          <rect x="20" width="20" height="40" fill="#fff" />
          <rect x="40" width="20" height="40" fill="#ef4135" />
        </>
      )}
      {locale === "de" && (
        <>
          <rect width="60" height="13.34" fill="#000" />
          <rect y="13.33" width="60" height="13.34" fill="#dd0000" />
          <rect y="26.66" width="60" height="13.34" fill="#ffce00" />
        </>
      )}
      {locale === "it" && (
        <>
          <rect width="20" height="40" fill="#009246" />
          <rect x="20" width="20" height="40" fill="#fff" />
          <rect x="40" width="20" height="40" fill="#ce2b37" />
        </>
      )}
      {locale === "es" && (
        // Without the coat of arms, as on Spain's civil flag.
        <>
          <rect width="60" height="40" fill="#aa151b" />
          <rect y="10" width="60" height="20" fill="#f1bf00" />
        </>
      )}
      {locale === "ja" && (
        <>
          <rect width="60" height="40" fill="#fff" />
          <circle cx="30" cy="20" r="12" fill="#bc002d" />
        </>
      )}
    </svg>
  );
}
