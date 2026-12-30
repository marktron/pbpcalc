"use client";

import { Info } from "lucide-react";
import { useEffect, useRef, type Dispatch } from "react";
import type { EventData } from "@/data/events/types";
import { track } from "@/lib/analytics";
import { fill, type Locale } from "@/lib/format";
import type { Strings } from "@/lib/i18n";
import { NIGHT_SLOWDOWN } from "@/lib/plan";
import {
  isValidSpeed,
  isValidStop,
  type Action,
  type PlannerState,
} from "@/lib/state";
import { waveGroups } from "@/lib/view";
import NumberField from "./NumberField";
import styles from "./GeneralControls.module.css";

interface Props {
  event: EventData;
  state: PlannerState;
  dispatch: Dispatch<Action>;
  strings: Strings;
  locale: Locale;
}

export default function GeneralControls({
  event,
  state,
  dispatch,
  strings: s,
  locale,
}: Props) {
  const info = useRef<HTMLDetailsElement>(null);
  // Close the night note on Escape and on a click outside it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = info.current;
      if (e.key !== "Escape" || !el?.open) return;
      el.open = false;
      el.querySelector("summary")?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      const el = info.current;
      if (el?.open && !el.contains(e.target as Node)) el.open = false;
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  const percent = (night: number) =>
    Math.round((NIGHT_SLOWDOWN[night - 1] ?? 0) * 100);
  const nightHint = fill(s.settings.nightSlowdownHint, {
    0: percent(2),
    1: percent(3),
    2: percent(4),
  });
  return (
    <div className={styles.panel}>
      <strong>{s.settings.generalSettings}</strong>
      <label>
        {s.settings.startingWave}
        <select
          id="wavePicker"
          value={state.waveId}
          onChange={(e) => {
            dispatch({ type: "setWave", waveId: e.target.value });
            track("setStartingWave", { wave: e.target.value });
          }}
        >
          {waveGroups(event, s, locale).map((group) => (
            <optgroup key={group.timeLimit} label={group.label}>
              {group.options.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <div className={styles.speedGroup}>
        <label>
          {s.settings.speed}
          <NumberField
            id="avgSpeedPicker"
            value={state.avgSpeedKmh}
            isValid={isValidSpeed}
            onCommit={(value) => {
              if (value === null) return;
              dispatch({ type: "setAvgSpeed", value });
              track("updateAvgSpeed", { speed: value });
            }}
          />
        </label>
        <span className={styles.night}>
          <label className={styles.toggle}>
            <input
              id="nightSlowdownToggle"
              type="checkbox"
              checked={state.nightSlowdown === true}
              aria-describedby="nightSlowdownHint"
              onChange={(e) => {
                dispatch({ type: "setNightSlowdown", value: e.target.checked });
                track("setNightSlowdown", { on: e.target.checked });
              }}
            />
            {s.settings.nightSlowdown}
          </label>
          {/* A <details>, like the language menu: it opens without JavaScript. */}
          <details
            className={styles.info}
            ref={info}
            onToggle={(e) => {
              // Slide the note back inside the window if it would run off the right edge.
              const note = e.currentTarget.querySelector("p");
              if (!note) return;
              note.style.transform = "";
              if (!e.currentTarget.open) return;
              const over =
                note.getBoundingClientRect().right -
                (document.documentElement.clientWidth - 10);
              if (over > 0) note.style.transform = `translateX(${-over}px)`;
            }}
          >
            <summary
              aria-label={s.settings.nightSlowdownAbout}
              title={s.settings.nightSlowdownAbout}
            >
              <Info className="icon" aria-hidden />
            </summary>
            <p id="nightSlowdownHint" className={styles.popup}>
              {nightHint}
            </p>
          </details>
        </span>
      </div>
      <label>
        {s.settings.timeAtCtrl}
        <NumberField
          id="avgCtrlTimePicker"
          value={state.avgStopHours}
          isValid={isValidStop}
          onCommit={(value) => {
            if (value === null) return;
            dispatch({ type: "setAvgStop", value });
            track("updateAvgCtrlTime", { time: value });
          }}
        />
      </label>
    </div>
  );
}
