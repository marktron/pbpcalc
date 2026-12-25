import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import About from "@/components/About";
import TimingTable from "@/components/TimingTable";
import { pbp2023 } from "@/data/events";
import { strings } from "@/lib/i18n";
import { computePlan } from "@/lib/plan";
import { defaultState } from "@/lib/state";
import userEvent from "@testing-library/user-event";

const renderTable = (avgSpeedKmh: number, avgStopHours = 0.5) => {
  const state = { ...defaultState(pbp2023), avgSpeedKmh, avgStopHours };
  render(
    <TimingTable
      plan={computePlan(pbp2023, state)}
      state={state}
      dispatch={() => {}}
      strings={strings.en}
      locale="en"
    />,
  );
};

describe("TimingTable with published closing times (2023)", () => {
  it("shows no warnings on a plan inside the limits", () => {
    renderTable(22);
    expect(screen.queryByTitle(/Control closed at/)).not.toBeInTheDocument();
    expect(screen.queryByTitle(/Over the/)).not.toBeInTheDocument();
    // Time in hand says when the control closes.
    expect(
      within(screen.getByTestId("row-villaines-la-juhel-out")).getByTitle("Control closes: Mon 06:59"),
    ).toBeInTheDocument();
  });

  it("flags closed controls but not food stops", () => {
    renderTable(12);
    expect(
      within(screen.getByTestId("row-villaines-la-juhel-out")).getByTitle("Control closed at 06:59"),
    ).toHaveTextContent(/^-\d\d:\d\d$/);
    expect(
      within(screen.getByTestId("row-mortagne-au-perche-out")).queryByTitle(/closed at/),
    ).not.toBeInTheDocument();
  });

  it("shows time in hand at each stop after the start", () => {
    renderTable(20);
    expect(screen.getByRole("columnheader", { name: "Time in Hand" })).toBeInTheDocument();
    expect(
      within(screen.getByTestId("row-villaines-la-juhel-out")).getByText("02:50"),
    ).toBeInTheDocument();
    expect(within(screen.getByTestId("row-finish")).getByText("20:00")).toBeInTheDocument();
  });

  it("flags a finish over the time limit", () => {
    renderTable(15, 1);
    expect(
      within(screen.getByTestId("row-finish")).getByTitle("Over the 90 hour limit"),
    ).toHaveTextContent(/^-\d\d:\d\d$/);
  });

  it("shows a moon on night arrivals only", () => {
    renderTable(20);
    // Mortagne at 23:27 is night; the 17:30 start is not.
    expect(
      within(screen.getByTestId("row-mortagne-au-perche-out")).getAllByRole("img", { name: "Night" }),
    ).toHaveLength(2);
    expect(
      within(screen.getByTestId("row-start")).queryByRole("img", { name: "Night" }),
    ).not.toBeInTheDocument();
  });
});

describe("About", () => {
  it("opens, shows the event year, and closes with Escape or the button", async () => {
    const user = userEvent.setup();
    render(<About strings={strings.en} year={2027} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "About" }));
    const dialog = screen.getByRole("dialog", { name: "About this site" });
    expect(dialog).toHaveTextContent("plan your 2027 Paris-Brest-Paris timing strategy");
    expect(dialog).not.toHaveTextContent(/\{\w+\}/);
    expect(within(dialog).getByRole("link", { name: "Paris-Brest-Paris" })).toHaveAttribute(
      "href",
      "https://www.paris-brest-paris.org/",
    );

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "About" }));
    await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
