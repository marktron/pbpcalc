import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import NumberField from "@/components/NumberField";

const setup = (props: Partial<React.ComponentProps<typeof NumberField>> = {}) => {
  const onCommit = vi.fn();
  render(
    <NumberField
      aria-label="n"
      value={20}
      isValid={(n) => n > 0 && n <= 80}
      onCommit={onCommit}
      {...props}
    />,
  );
  return { onCommit, input: screen.getByLabelText("n") as HTMLInputElement, user: userEvent.setup() };
};

describe("NumberField", () => {
  it("shows the committed value", () => {
    expect(setup().input.value).toBe("20");
  });

  it("commits each valid value as it is typed", async () => {
    const { input, onCommit, user } = setup();
    await user.clear(input);
    await user.type(input, "22.5");
    expect(onCommit.mock.calls.map((c) => c[0])).toEqual([2, 22, 22, 22.5]);
    expect(input.value).toBe("22.5");
  });

  it("accepts a decimal comma", async () => {
    const { input, onCommit, user } = setup();
    await user.clear(input);
    await user.type(input, "0,5");
    expect(onCommit).toHaveBeenLastCalledWith(0.5);
  });

  it("does not commit text or out-of-range numbers, and snaps back on blur", async () => {
    const { input, onCommit, user } = setup();
    await user.clear(input);
    await user.type(input, "abc");
    await user.clear(input);
    await user.type(input, "900");
    expect(onCommit.mock.calls.map((c) => c[0])).toEqual([9]); // "9" on the way to "900"
    await user.tab();
    expect(input.value).toBe("20"); // the prop never changed in this test
  });

  it("leaves a required field alone when emptied", async () => {
    const { input, onCommit, user } = setup();
    await user.clear(input);
    expect(onCommit).not.toHaveBeenCalled();
  });

  it("clears an optional field to null and shows the placeholder", async () => {
    const { input, onCommit, user } = setup({ value: 4, clearable: true, placeholder: "0.5" });
    await user.clear(input);
    expect(onCommit).toHaveBeenLastCalledWith(null);
    expect(input.placeholder).toBe("0.5");
  });

  it("shows zero as a value, not as empty", () => {
    const { input } = setup({ value: 0, clearable: true, isValid: (n) => n >= 0 });
    expect(input.value).toBe("0");
  });

  it("is empty when no value is set", () => {
    expect(setup({ value: null, clearable: true }).input.value).toBe("");
  });
});
