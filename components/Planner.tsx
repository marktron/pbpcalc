"use client";

import { X } from "lucide-react";
import { useMemo } from "react";
import { currentEvent } from "@/data/events";
import type { Locale } from "@/lib/format";
import { strings } from "@/lib/i18n";
import { computePlan } from "@/lib/plan";
import { usePlannerState } from "@/lib/usePlannerState";
import Chart from "./Chart";
import GeneralControls from "./GeneralControls";
import TimingTable from "./TimingTable";
import styles from "./Planner.module.css";

/** The interactive part of the page: chart, general settings and table. */
export default function Planner({ locale }: { locale: Locale }) {
  const event = currentEvent;
  const s = strings[locale];
  const [state, dispatch, hydrated] = usePlannerState(event);
  const plan = useMemo(() => computePlan(event, state), [event, state]);

  return (
    <>
      <Chart plan={plan} event={event} strings={s} locale={locale} />
      {hydrated && !state.introDismissed && (
        <div className={styles.instructions}>
          <button
            type="button"
            className={styles.dismiss}
            aria-label={s.nav.close}
            onClick={() => dispatch({ type: "dismissIntro" })}
          >
            <X className="icon" aria-hidden />
          </button>
          {s.instructions}
        </div>
      )}
      <GeneralControls
        event={event}
        state={state}
        dispatch={dispatch}
        strings={s}
        locale={locale}
      />
      <TimingTable
        plan={plan}
        state={state}
        dispatch={dispatch}
        strings={s}
        locale={locale}
      />
    </>
  );
}
