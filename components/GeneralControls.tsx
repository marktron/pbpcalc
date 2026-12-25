"use client";

import type { Dispatch } from "react";
import type { EventData } from "@/data/events/types";
import { track } from "@/lib/analytics";
import type { Locale } from "@/lib/format";
import type { Strings } from "@/lib/i18n";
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
