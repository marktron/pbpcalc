import { fireEvent, render } from "@testing-library/react";
import { forwardRef, useImperativeHandle } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { pbp2027 } from "@/data/events";
import { strings } from "@/lib/i18n";
import { computePlan } from "@/lib/plan";
import { defaultState } from "@/lib/state";

// A stand-in for the Chart.js chart, which records what it is asked to do.
// `resize` is on the prototype, as it is on the real one.
const { FakeChart, made } = vi.hoisted(() => {
  const made: { calls: string[]; options: { devicePixelRatio?: number } }[] = [];
  class FakeChart {
    calls: string[] = [];
    options: { devicePixelRatio?: number } = {};
    canvas = {};
    constructor() {
      made.push(this);
    }
    stop() {
      this.calls.push("stop");
    }
    resize(width?: number, height?: number) {
      this.calls.push(width === undefined ? "resize to fit" : `resize ${width}x${height}`);
    }
    update(mode?: string) {
      this.calls.push(`update ${mode}`);
    }
  }
  return { FakeChart, made };
});
vi.mock("react-chartjs-2", () => ({
  Scatter: forwardRef(function Scatter(_props: object, ref) {
    useImperativeHandle(ref, () => new FakeChart(), []);
    return <canvas />;
  }),
}));
vi.mock("@/app/fonts", () => ({ workSans: { style: { fontFamily: "Work Sans" } } }));

import Chart from "@/components/Chart";

const plan = computePlan(pbp2027, defaultState(pbp2027));
const chart = () => made[made.length - 1]!;
/** What Chart.js itself does when its box changes size. */
const boxChanged = () => (chart() as unknown as { resize: () => void }).resize();

describe("Chart, when the page is printed", () => {
  let container: HTMLElement;
  beforeEach(() => {
    made.length = 0;
    ({ container } = render(<Chart plan={plan} event={pbp2027} strings={strings.en} locale="en" />));
  });

  it("redraws at the paper's size, sharply, with any animation ended first", () => {
    fireEvent(window, new Event("beforeprint"));
    expect(chart().calls).toEqual(["stop", "resize 1000x450", "update none"]);
    expect(chart().options.devicePixelRatio).toBeGreaterThanOrEqual(3);
  });

  it("gives its box the same shape as that drawing", () => {
    const plot = container.querySelector("canvas")!.parentElement!;
    expect(plot.style.getPropertyValue("--print-shape")).toBe("1000 / 450");
  });

  it("keeps the paper size while the print layout moves its box about", () => {
    fireEvent(window, new Event("beforeprint"));
    boxChanged();
    boxChanged();
    fireEvent(window, new Event("beforeprint")); // some browsers say it twice
    expect(chart().calls).toEqual(["stop", "resize 1000x450", "update none"]);
  });

  it("goes back to fitting the screen when the print ends", () => {
    fireEvent(window, new Event("beforeprint"));
    fireEvent(window, new Event("afterprint"));
    expect(chart().calls.at(-1)).toBe("resize to fit");
    expect(chart().options.devicePixelRatio).toBeUndefined();

    // And follows its box again from then on.
    boxChanged();
    expect(chart().calls.slice(-2)).toEqual(["resize to fit", "resize to fit"]);
  });

  it("goes back when the reader uses the page again, should the browser never say the print ended", () => {
    fireEvent(window, new Event("beforeprint"));
    fireEvent.keyDown(window, { key: "Tab" });
    expect(chart().calls.at(-1)).toBe("resize to fit");
  });

  it("leaves the chart alone when nothing is being printed", () => {
    fireEvent(window, new Event("afterprint"));
    fireEvent.keyDown(window, { key: "Tab" });
    fireEvent.pointerDown(window);
    expect(chart().calls).toEqual([]);
  });
});
