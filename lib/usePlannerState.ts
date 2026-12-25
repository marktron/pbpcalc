"use client";

import { useEffect, useReducer, useState, type Dispatch } from "react";
import type { EventData } from "@/data/events/types";
import {
  defaultState,
  reducer,
  restoreState,
  serializeState,
  storageKey,
  type Action,
  type PlannerState,
} from "./state";

/**
 * Planner state backed by localStorage. The first render always uses the
 * defaults so it matches the static HTML; saved settings load right after.
 */
export function usePlannerState(
  event: EventData,
): [PlannerState, Dispatch<Action>, boolean] {
  const [state, dispatch] = useReducer(reducer, event, defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const storage = window.localStorage;
      dispatch({
        type: "hydrate",
        state: restoreState(storage.getItem(storageKey(event)), event, {
          avgSpeed: storage.getItem("avgSpeed"),
          avgCtrlTime: storage.getItem("avgCtrlTime"),
          showIntroInstructions: storage.getItem("showIntroInstructions"),
        }),
      });
    } catch {
      // Storage blocked (private mode, embedded view): run with defaults.
    }
    setHydrated(true);
  }, [event]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(storageKey(event), serializeState(state));
    } catch {
      // Nothing to do: the plan still works for this visit.
    }
  }, [event, hydrated, state]);

  return [state, dispatch, hydrated];
}
