"use client";

import { Croissant, Flag, MapPin, Moon } from "lucide-react";
import type { Dispatch } from "react";
import type { StopType } from "@/data/events/types";
import { track } from "@/lib/analytics";
import { fill, formatNumberInput, type Locale } from "@/lib/format";
import type { Strings } from "@/lib/i18n";
import type { Override, Plan } from "@/lib/plan";
import {
  isValidSpeed,
  isValidStop,
  type Action,
  type PlannerState,
} from "@/lib/state";
import { distanceLabel, tableRows } from "@/lib/view";
import NumberField from "./NumberField";
import styles from "./TimingTable.module.css";

interface Props {
  plan: Plan;
  state: PlannerState;
  dispatch: Dispatch<Action>;
  strings: Strings;
  locale: Locale;
}

function StopIcon({ type, strings: s }: { type: StopType; strings: Strings }) {
  const [Icon, label] =
    type === "FOOD"
      ? ([Croissant, s.timeTable.foodOnly] as const)
      : type === "CONTROL"
        ? ([MapPin, s.timeTable.controlPoint] as const)
        : ([Flag, s.timeTable.startFinish] as const);
  return (
    <span title={label}>
      <Icon className="icon" aria-label={label} role="img" />
    </span>
  );
}

function NightIcon({ strings: s }: { strings: Strings }) {
  return (
    <span title={s.chart.night}>
      <Moon className="icon" aria-label={s.chart.night} role="img" />
    </span>
  );
}

export default function TimingTable({
  plan,
  state,
  dispatch,
  strings: s,
  locale,
}: Props) {
  const t = s.timeTable;
  const setOverride = (
    stopId: string,
    field: keyof Override,
    value: number | null,
  ) => {
    dispatch({ type: "setOverride", stopId, field, value });
    track("updateControlInfo", {
      stop: stopId,
      type: field === "speedKmh" ? "SPEED" : "TIME",
      value,
    });
  };

  return (
    <div className={styles.table} role="table">
      <div className={styles.header} role="row">
        <div className={`${styles.headerCell} ${styles.right}`} role="columnheader">{t.distance}</div>
        <div className={`${styles.headerCell} ${styles.center}`} role="columnheader">{t.speed}</div>
        <div className={`${styles.headerCell} ${styles.left}`} role="columnheader">{t.elapsedTime}</div>
        <div className={`${styles.headerCell} ${styles.left} ${styles.grow}`} role="columnheader">{t.control}</div>
        <div className={`${styles.headerCell} ${styles.right} ${styles.wide}`} role="columnheader">{t.arrival}</div>
        <div className={`${styles.headerCell} ${styles.right}`} role="columnheader">{t.timeInHand}</div>
        <div className={`${styles.headerCell} ${styles.center} ${styles.wide}`} role="columnheader">{t.hoursAtCtrl}</div>
        <div className={`${styles.headerCell} ${styles.right} ${styles.wide}`} role="columnheader">{t.departure}</div>
      </div>
      {tableRows(plan, s, locale).map(
        ({ row, isStart, isFinish, elapsed, arrival, departure, timeInHand, behind, warning }) => {
          const { stop } = row;
          const override = state.overrides[stop.id];
          return (
            <div
              className={styles.row}
              role="row"
              key={stop.id}
              data-testid={`row-${stop.id}`}
            >
              <div
                className={`${styles.cell} ${styles.distance}`}
                role="cell"
                data-label={t.distance}
                title={stop.distanceConfirmed ? undefined : t.estimated}
              >
                {distanceLabel(row)} km
              </div>
              <div className={`${styles.cell} ${styles.speed}`} role="cell" data-label={t.speedUnit}>
                {!isStart && (
                  <NumberField
                    id={`speed-${stop.id}`}
                    aria-label={fill(t.speedTo, { 0: stop.name })}
                    value={override?.speedKmh ?? null}
                    placeholder={formatNumberInput(state.avgSpeedKmh)}
                    isValid={isValidSpeed}
                    clearable
                    onCommit={(value) => setOverride(stop.id, "speedKmh", value)}
                  />
                )}
              </div>
              <div className={`${styles.cell} ${styles.elapsed}`} role="cell" data-label={t.elapsedTime}>
                {elapsed}
              </div>
              <div className={`${styles.cell} ${styles.name}`} role="cell">
                <StopIcon type={stop.type} strings={s} />
                <strong>{stop.name}</strong>
                {warning && <span className={styles.closed}>{warning}</span>}
              </div>
              <div className={`${styles.cell} ${styles.arrival}`} role="cell" data-label={t.arrivalTime}>
                {arrival !== null && (
                  <>
                    {row.arrivalAtNight && <NightIcon strings={s} />}
                    {arrival}
                  </>
                )}
              </div>
              <div
                className={`${styles.cell} ${styles.inHand} ${behind ? styles.behind : ""}`}
                role="cell"
                data-label={t.timeInHand}
              >
                {timeInHand}
              </div>
              <div className={`${styles.cell} ${styles.stopTime}`} role="cell" data-label={t.hoursAtCtrl}>
                {!isStart && !isFinish && (
                  <NumberField
                    id={`stop-${stop.id}`}
                    aria-label={fill(t.hoursAt, { 0: stop.name })}
                    value={override?.stopHours ?? null}
                    placeholder={formatNumberInput(state.avgStopHours)}
                    isValid={isValidStop}
                    clearable
                    onCommit={(value) => setOverride(stop.id, "stopHours", value)}
                  />
                )}
              </div>
              <div className={`${styles.cell} ${styles.departure}`} role="cell" data-label={t.departureTime}>
                {departure !== null && (
                  <>
                    {row.departureAtNight && <NightIcon strings={s} />}
                    {departure}
                  </>
                )}
              </div>
            </div>
          );
        },
      )}
    </div>
  );
}
