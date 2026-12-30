import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { pbp2027 } from "@/data/events";
import { formatDuration } from "@/lib/format";
import { strings } from "@/lib/i18n";
import { computePlan } from "@/lib/plan";
import { defaultState, serializeState, storageKey } from "@/lib/state";

// The chart needs a real canvas and next/font; its logic is covered in
// tests/unit/view.test.ts. Here it only reports the finish time.
vi.mock("@/components/Chart", () => ({
  default: ({ plan }: { plan: { finishHours: number } }) => (
    <p data-testid="projected-finish">{plan.finishHours}</p>
  ),
}));

import Planner from "@/components/Planner";

const KEY = storageKey(pbp2027);
const saved = () => JSON.parse(window.localStorage.getItem(KEY)!);
const rowOf = (id: string) => within(screen.getByTestId(`row-${id}`));
const finish = () => Number(screen.getByTestId("projected-finish").textContent);
const expected = (over: Partial<ReturnType<typeof defaultState>>) =>
  computePlan(pbp2027, { ...defaultState(pbp2027), ...over });

describe("Planner", () => {
  let user: ReturnType<typeof userEvent.setup>;
  beforeEach(() => {
    user = userEvent.setup();
  });

  it("renders one row per stop with the default plan", () => {
    render(<Planner locale="en" strings={strings.en} />);
    expect(screen.getAllByTestId(/^row-/)).toHaveLength(pbp2027.stops.length);
    expect(finish()).toBeCloseTo(expected({}).finishHours, 10);
    expect(rowOf("brest").getByText("590 km")).toBeInTheDocument();
    expect(rowOf("pontivy").getByText(/^≈ \d+ km$/)).toBeInTheDocument();
  });

  it("offers every wave from the event data, with the default selected", () => {
    render(<Planner locale="en" strings={strings.en} />);
    const picker = screen.getByLabelText("Starting Wave") as HTMLSelectElement;
    expect(within(picker).getAllByRole("option")).toHaveLength(pbp2027.waves.length);
    expect(picker.value).toBe(pbp2027.defaultWaveId);
    expect(within(picker).getByRole("group", { name: "84 hours" })).toBeInTheDocument();
  });

  it("recalculates when the general speed changes", async () => {
    render(<Planner locale="en" strings={strings.en} />);
    const speed = screen.getByLabelText("Speed (km/h)");
    await user.clear(speed);
    await user.type(speed, "25");
    expect(finish()).toBeCloseTo(expected({ avgSpeedKmh: 25 }).finishHours, 10);
    expect(rowOf("finish").getByText(formatDuration(finish()))).toBeInTheDocument();
  });

  it("changes the start time with the wave", async () => {
    render(<Planner locale="en" strings={strings.en} />);
    expect(rowOf("start").getByText("Sun 17:45")).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText("Starting Wave"), "mon-0500");
    expect(rowOf("start").getByText("Mon 05:00")).toBeInTheDocument();
  });

  it("applies a per-stop override, including zero hours, and can clear it", async () => {
    render(<Planner locale="en" strings={strings.en} />);
    const hours = screen.getByLabelText("Hours at Brest") as HTMLInputElement;
    expect(hours.value).toBe("");
    expect(hours.placeholder).toBe("0.5");

    await user.type(hours, "4");
    expect(finish()).toBeCloseTo(expected({ overrides: { brest: { stopHours: 4 } } }).finishHours, 10);

    await user.clear(hours);
    await user.type(hours, "0");
    expect(finish()).toBeCloseTo(expected({ overrides: { brest: { stopHours: 0 } } }).finishHours, 10);
    expect(saved().overrides).toEqual({ brest: { stopHours: 0 } });

    await user.clear(hours);
    expect(finish()).toBeCloseTo(expected({}).finishHours, 10);
    expect(saved().overrides).toEqual({});
  });

  it("applies a per-leg speed", async () => {
    render(<Planner locale="en" strings={strings.en} />);
    await user.type(screen.getByLabelText("Speed to Pontivy (km/h)"), "15");
    expect(finish()).toBeCloseTo(
      expected({ overrides: { pontivy: { speedKmh: 15 } } }).finishHours,
      10,
    );
  });

  it("rides slower at night when the box is ticked, and remembers it", async () => {
    const first = render(<Planner locale="en" strings={strings.en} />);
    const box = screen.getByLabelText("Ride slower at night") as HTMLInputElement;
    expect(box.checked).toBe(false);
    const flat = finish();

    await user.click(box);
    expect(finish()).toBeCloseTo(expected({ nightSlowdown: true }).finishHours, 10);
    expect(finish()).toBeGreaterThan(flat);
    expect(saved().nightSlowdown).toBe(true);

    // A leg ridden in the dark shows its lowered speed; one with its own speed keeps it.
    const slowed = expected({ nightSlowdown: true })
      .rows.filter((r) => r.effectiveSpeedKmh !== null)
      .reduce((a, b) => (b.effectiveSpeedKmh! < a.effectiveSpeedKmh! ? b : a));
    const field = screen.getByLabelText(`Speed to ${slowed.stop.name} (km/h)`, {
      selector: `#speed-${slowed.stop.id}`,
    }) as HTMLInputElement;
    expect(Number(field.placeholder)).toBeLessThan(20);
    expect(Number(field.placeholder)).toBeGreaterThanOrEqual(17.6);
    first.unmount();

    render(<Planner locale="en" strings={strings.en} />);
    expect((screen.getByLabelText("Ride slower at night") as HTMLInputElement).checked).toBe(true);
    await user.click(screen.getByLabelText("Ride slower at night"));
    expect(finish()).toBe(flat);
  });

  it("explains the night setting in a note behind an info icon", async () => {
    render(<Planner locale="en" strings={strings.en} />);
    const note = screen.getByText(
      /11% slower on the second night, 12% on the third and 10% on the fourth/,
    );
    expect(note).not.toBeVisible();
    const box = screen.getByLabelText("Ride slower at night");
    expect(box).toHaveAccessibleDescription(/From PBP 2023 rider data/);

    const icon = screen.getByLabelText("About riding slower at night");
    await user.click(icon);
    expect(note).toBeVisible();
    expect((box as HTMLInputElement).checked).toBe(false); // opening the note does not tick the box

    await user.keyboard("{Escape}");
    expect(note).not.toBeVisible();
    expect(icon).toHaveFocus();

    await user.click(icon);
    await user.click(screen.getByLabelText("Speed (km/h)"));
    expect(note).not.toBeVisible();
  });

  it("puts the night setting right after the speed field", () => {
    render(<Planner locale="en" strings={strings.en} />);
    const speed = screen.getByLabelText("Speed (km/h)");
    const box = screen.getByLabelText("Ride slower at night");
    const stops = screen.getByLabelText("Time at Controls (hours)");
    expect(speed.compareDocumentPosition(box) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(box.compareDocumentPosition(stops) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("has no speed field at the start and no stop field at the start or finish", () => {
    render(<Planner locale="en" strings={strings.en} />);
    expect(rowOf("start").queryAllByRole("textbox")).toHaveLength(0);
    expect(rowOf("finish").getAllByRole("textbox")).toHaveLength(1);
    expect(rowOf("brest").getAllByRole("textbox")).toHaveLength(2);
  });

  it("saves every setting and restores it on the next visit", async () => {
    const first = render(<Planner locale="en" strings={strings.en} />);
    await user.selectOptions(screen.getByLabelText("Starting Wave"), "sun-1600");
    const speed = screen.getByLabelText("Speed (km/h)");
    await user.clear(speed);
    await user.type(speed, "24");
    await user.type(screen.getByLabelText("Hours at Loudéac"), "5");
    const before = finish();
    first.unmount();

    render(<Planner locale="en" strings={strings.en} />);
    expect((screen.getByLabelText("Starting Wave") as HTMLSelectElement).value).toBe("sun-1600");
    expect((screen.getByLabelText("Speed (km/h)") as HTMLInputElement).value).toBe("24");
    expect((screen.getByLabelText("Hours at Loudéac") as HTMLInputElement).value).toBe("5");
    expect(finish()).toBe(before);
  });

  it("survives a wave saved for another edition", () => {
    window.localStorage.setItem(
      KEY,
      serializeState({ ...defaultState(pbp2027), waveId: "G" }),
    );
    render(<Planner locale="en" strings={strings.en} />);
    expect((screen.getByLabelText("Starting Wave") as HTMLSelectElement).value).toBe(
      pbp2027.defaultWaveId,
    );
    expect(screen.queryByText(/invalid/i)).not.toBeInTheDocument();
  });

  it("picks up the pace saved by the 2023 site", () => {
    window.localStorage.setItem("startWave", "K");
    window.localStorage.setItem("avgSpeed", "23");
    window.localStorage.setItem("avgCtrlTime", "0.75");
    render(<Planner locale="en" strings={strings.en} />);
    expect((screen.getByLabelText("Speed (km/h)") as HTMLInputElement).value).toBe("23");
    expect((screen.getByLabelText("Time at Controls (hours)") as HTMLInputElement).value).toBe("0.75");
  });

  it("always shows the instructions, with no button to dismiss them", () => {
    render(<Planner locale="en" strings={strings.en} />);
    expect(screen.getByText(/^Instructions:/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
  });

  it("renders in French, including input labels and day names", () => {
    render(<Planner locale="fr" strings={strings.fr} />);
    expect(screen.getByLabelText("Vague")).toBeInTheDocument();
    expect(screen.getByLabelText("Heures à Brest")).toBeInTheDocument();
    expect(screen.getByLabelText("Vitesse jusqu'à Pontivy (km/h)")).toBeInTheDocument();
    expect(rowOf("start").getByText("dim. 17:45")).toBeInTheDocument();
  });

  it("marks food-only stops differently from controls", () => {
    render(<Planner locale="en" strings={strings.en} />);
    expect(
      rowOf("mortagne-out").getByRole("img", { name: /Food and services only/ }),
    ).toBeInTheDocument();
    expect(rowOf("mortagne-back").getByRole("img", { name: "Control Point" })).toBeInTheDocument();
  });
});
