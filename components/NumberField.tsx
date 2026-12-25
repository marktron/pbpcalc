"use client";

import { useState } from "react";
import { formatNumberInput, parseNumberInput } from "@/lib/format";

interface Props {
  /** The committed value. Null means "not set": the placeholder shows instead. */
  value: number | null;
  /**
   * Called with a number when the text is a valid value, and with null when
   * the field is emptied (only if `clearable`).
   */
  onCommit: (value: number | null) => void;
  isValid: (value: number) => boolean;
  clearable?: boolean;
  placeholder?: string;
  id?: string;
  "aria-label"?: string;
  className?: string;
}

/**
 * A text input for a decimal number. While focused it shows exactly what was
 * typed, so "0." or "0,5" can be entered; anything that is not a usable number
 * is simply not committed, and the field snaps back on blur.
 */
export default function NumberField({
  value,
  onCommit,
  isValid,
  clearable = false,
  placeholder,
  ...rest
}: Props) {
  const [draft, setDraft] = useState<string | null>(null);

  const change = (text: string) => {
    setDraft(text);
    const parsed = parseNumberInput(text);
    if (parsed.kind === "empty") {
      if (clearable) onCommit(null);
    } else if (parsed.kind === "value" && isValid(parsed.value)) {
      onCommit(parsed.value);
    }
  };

  return (
    <input
      {...rest}
      type="text"
      inputMode="decimal"
      autoComplete="off"
      placeholder={placeholder}
      value={draft ?? (value === null ? "" : formatNumberInput(value))}
      onChange={(e) => change(e.target.value)}
      onBlur={() => setDraft(null)}
    />
  );
}
