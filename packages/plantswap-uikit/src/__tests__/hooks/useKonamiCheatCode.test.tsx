import { fireEvent, renderHook } from "@testing-library/react";
import { useKonamiCheatCode } from "../../hooks";

const CODE = ["Up", "Up", "Down", "Down", "Left", "Right", "Left", "Right"];
const press = (keys: string[]) => keys.forEach((key) => fireEvent.keyUp(document, { key: `Arrow${key}` }));

describe("useKonamiCheatCode", () => {
  it("calls the newest handler when the component renders halfway", () => {
    const first = jest.fn();
    const second = jest.fn();
    const { rerender } = renderHook(({ handler }) => useKonamiCheatCode(handler), {
      initialProps: { handler: first },
    });

    press(CODE.slice(0, 4));
    rerender({ handler: second });
    press(CODE.slice(4));

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });

  it("accepts an extra key before the code", () => {
    const handler = jest.fn();
    renderHook(() => useKonamiCheatCode(handler));

    press(["Up", ...CODE]);

    expect(handler).toHaveBeenCalledTimes(1);
  });
});
