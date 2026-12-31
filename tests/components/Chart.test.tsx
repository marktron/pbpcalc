import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { pbp2027 } from "@/data/events";
import { strings } from "@/lib/i18n";
import { computePlan } from "@/lib/plan";
import { defaultState } from "@/lib/state";

// No canvas and no next/font here: the drawing is Chart.js's own business.
// The stand-in reports which datasets it was told to hide.
vi.mock("react-chartjs-2", () => ({
  Scatter: ({ data }: { data: { datasets: { hidden?: boolean }[] } }) => (
    <p data-testid="hidden">{data.datasets.map((d) => (d.hidden ? "0" : "1")).join("")}</p>
  ),
}));
vi.mock("@/app/fonts", () => ({ workSans: { style: { fontFamily: "Work Sans" } } }));

import Chart from "@/components/Chart";

const plan = computePlan(pbp2027, defaultState(pbp2027));
const show = (locale: "en" | "fr" = "en") =>
  render(<Chart plan={plan} event={pbp2027} strings={strings[locale]} locale={locale} />);
const drawn = () => screen.getByTestId("hidden").textContent;

describe("Chart", () => {
  it("loads with both lines drawn and the estimated bulge off", () => {
    show();
    expect(drawn()).toBe("110000");
    expect(screen.getByRole("button", { name: "Projected Time" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "≈ Control closing times" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "Estimated bulge" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("turns the bulge on and off from its legend entry, all four datasets together", async () => {
    const user = userEvent.setup();
    show();
    const bulge = screen.getByRole("button", { name: "Estimated bulge" });
    await user.click(bulge);
    expect(drawn()).toBe("111111");
    expect(bulge).toHaveAttribute("aria-pressed", "true");
    await user.click(bulge);
    expect(drawn()).toBe("110000");
  });

  it("hides and shows each line on its own", async () => {
    const user = userEvent.setup();
    show();
    await user.click(screen.getByRole("button", { name: "≈ Control closing times" }));
    expect(drawn()).toBe("100000");
    await user.click(screen.getByRole("button", { name: "Projected Time" }));
    expect(drawn()).toBe("000000");
    await user.click(screen.getByRole("button", { name: "Projected Time" }));
    expect(drawn()).toBe("100000");
  });

  it("works from the keyboard", async () => {
    const user = userEvent.setup();
    show();
    screen.getByRole("button", { name: "Estimated bulge" }).focus();
    await user.keyboard("{Enter}");
    expect(drawn()).toBe("111111");
    await user.keyboard(" ");
    expect(drawn()).toBe("110000");
  });

  it("explains the bulge in a note behind an info icon, without switching it on", async () => {
    const user = userEvent.setup();
    show();
    const note = screen.getByText(/^When each control is likely to be busiest, from PBP 2023 arrival times\./);
    expect(note).not.toBeVisible();
    expect(screen.getByRole("button", { name: "Estimated bulge" })).toHaveAccessibleDescription(
      /shortest stretch of time in which half of the riders arrived/,
    );

    const icon = screen.getByLabelText("About the estimated bulge");
    await user.click(icon);
    expect(note).toBeVisible();
    expect(drawn()).toBe("110000");

    await user.keyboard("{Escape}");
    expect(note).not.toBeVisible();
    expect(icon).toHaveFocus();
  });

  it("gives only the bulge an info icon", () => {
    show();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(document.querySelectorAll("button[aria-expanded]")).toHaveLength(1);
  });

  it("is worded in the page's language", () => {
    show("fr");
    expect(screen.getByRole("button", { name: "Gros du peloton (estimation)" })).toBeInTheDocument();
    expect(screen.getByLabelText("À propos du gros du peloton")).toBeInTheDocument();
  });

  it("has no bulge entry for an event with no earlier riders to show", () => {
    const bare = { ...pbp2027, fieldReference: undefined };
    render(
      <Chart plan={computePlan(bare, defaultState(bare))} event={bare} strings={strings.en} locale="en" />,
    );
    expect(screen.queryByRole("button", { name: "Estimated bulge" })).not.toBeInTheDocument();
    expect(drawn()).toBe("11");
  });
});
