"use client";

import type { Dispatch } from "react";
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
import InfoNote from "./InfoNote";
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
          <InfoNote
            label={s.settings.nightSlowdownAbout}
            closeLabel={s.nav.close}
            id="nightSlowdownHint"
          >
            {nightHint}
          </InfoNote>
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
