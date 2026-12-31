import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import InfoNote from "@/components/InfoNote";

const user = userEvent.setup();

function show() {
  render(
    <div>
      <input aria-label="Something else" />
      <InfoNote label="About this" closeLabel="Close" id="why">
        Because.
      </InfoNote>
      <InfoNote label="About that" closeLabel="Close" id="how">
        Like so.
      </InfoNote>
    </div>,
  );
  return {
    icon: screen.getByRole("button", { name: "About this" }),
    note: screen.getByText("Because."),
  };
}

describe("InfoNote", () => {
  let icon: HTMLElement;
  let note: HTMLElement;
  beforeEach(async () => {
    ({ icon, note } = show());
    expect(note).not.toBeVisible();
    expect(icon).toHaveAttribute("aria-expanded", "false");
    await user.click(icon);
    expect(note).toBeVisible();
    expect(icon).toHaveAttribute("aria-expanded", "true");
  });

  it("closes from its close button, and hands focus back to the icon", async () => {
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(note).not.toBeVisible();
    expect(icon).toHaveFocus();
  });

  it("closes on a press on the note itself", async () => {
    await user.click(note);
    expect(note).not.toBeVisible();
  });

  it("closes on a press anywhere else", async () => {
    await user.click(document.body);
    expect(note).not.toBeVisible();
  });

  it("closes on a touch anywhere else", async () => {
    document.body.dispatchEvent(new Event("touchstart", { bubbles: true }));
    await expect.poll(() => note.closest("[hidden]")).not.toBeNull();
  });

  it("closes when the keyboard moves on to something else", async () => {
    screen.getByLabelText("Something else").focus();
    await expect.poll(() => note.closest("[hidden]")).not.toBeNull();
  });

  it("closes on Escape, and hands focus back to the icon", async () => {
    await user.keyboard("{Escape}");
    expect(note).not.toBeVisible();
    expect(icon).toHaveFocus();
  });

  it("closes from the icon again", async () => {
    await user.click(icon);
    expect(note).not.toBeVisible();
    expect(icon).toHaveAttribute("aria-expanded", "false");
  });

  it("closes when another note is opened", async () => {
    await user.click(screen.getByRole("button", { name: "About that" }));
    expect(note).not.toBeVisible();
    expect(screen.getByText("Like so.")).toBeVisible();
  });

  it("stays open when the press was to select its text", () => {
    const range = document.createRange();
    range.selectNodeContents(note);
    window.getSelection()!.removeAllRanges(); // addRange is ignored while one is set
    window.getSelection()!.addRange(range);
    fireEvent.click(note);
    expect(note).toBeVisible();

    window.getSelection()!.removeAllRanges();
    fireEvent.click(note);
    expect(note).not.toBeVisible();
  });

  it("keeps the close button out of the text that describes the control", () => {
    expect(document.getElementById("why")).toHaveTextContent(/^Because\.$/);
  });
});
