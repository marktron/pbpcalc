"use client";

import { useMemo } from "react";
import { currentEvent } from "@/data/events";
import type { Locale } from "@/lib/format";
import type { Strings } from "@/lib/i18n";
import { computePlan } from "@/lib/plan";
import { usePlannerState } from "@/lib/usePlannerState";
import Chart from "./Chart";
import Summary from "./Summary";
import GeneralControls from "./GeneralControls";
import TimingTable from "./TimingTable";
import styles from "./Planner.module.css";

/**
 * The interactive part of the page: chart, general settings and table.
 * The strings arrive as a prop from the server so that the browser bundle
 * holds one language, not all of them. `locale` formats the day names.
 */
export default function Planner({ locale, strings: s }: { locale: Locale; strings: Strings }) {
  const event = currentEvent;
  const [state, dispatch] = usePlannerState(event);
  const plan = useMemo(() => computePlan(event, state), [event, state]);

  return (
    <>
      <Summary plan={plan} strings={s} locale={locale} />
      <Chart plan={plan} event={event} strings={s} locale={locale} />
      <p className={styles.instructions}>{s.instructions}</p>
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
