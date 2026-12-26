import React from "react";
import { act, fireEvent, screen } from "@testing-library/react";
import { renderWithTheme } from "../../testHelpers";
import { useTooltip } from "../../hooks";
import type { TriggerType } from "../../hooks";

// jsdom looks like a touch device
jest.mock("../../util/isTouchDevice", () => ({ __esModule: true, default: () => false }));

const Example: React.FC<{ trigger: TriggerType }> = ({ trigger }) => {
  const { targetRef, tooltip, tooltipVisible } = useTooltip("Details", { trigger });

  return (
    <>
      <button type="button" ref={targetRef}>
        Target
      </button>
      {tooltipVisible && tooltip}
    </>
  );
};

/** Every listener that is added and not removed again. */
const trackListeners = (element: HTMLElement) => {
  const active: [string, unknown][] = [];
  const { addEventListener, removeEventListener } = element;
  jest.spyOn(element, "addEventListener").mockImplementation((type: string, listener: unknown) => {
    active.push([type, listener]);
    addEventListener.call(element, type, listener as EventListener);
  });
  jest.spyOn(element, "removeEventListener").mockImplementation((type: string, listener: unknown) => {
    const index = active.findIndex((entry) => entry[0] === type && entry[1] === listener);
    if (index >= 0) active.splice(index, 1);
    removeEventListener.call(element, type, listener as EventListener);
  });
  return active;
};

describe("useTooltip", () => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    jest.useRealTimers();
    document.getElementById("portal-root")?.remove();
  });

  it("shows on hover and hides after the pointer leaves", () => {
    renderWithTheme(<Example trigger="hover" />);
    const target = screen.getByText("Target");

    fireEvent.mouseEnter(target);
    expect(screen.queryByText("Details")).toBeInTheDocument();
    fireEvent.mouseLeave(target);
    act(() => jest.runAllTimers());
    expect(screen.queryByText("Details")).not.toBeInTheDocument();
  });

  it("does not pile up listeners on the target", () => {
    renderWithTheme(<Example trigger="hover" />);
    const target = screen.getByText("Target");
    const active = trackListeners(target);

    for (let i = 0; i < 3; i += 1) {
      fireEvent.mouseEnter(target);
      fireEvent.mouseLeave(target);
      act(() => jest.runAllTimers());
    }

    expect(active.filter(([type]) => type === "mouseleave")).toHaveLength(1);
  });

  it("toggles on click and closes on a click outside", () => {
    renderWithTheme(<Example trigger="click" />);
    const target = screen.getByText("Target");

    fireEvent.click(target);
    expect(screen.queryByText("Details")).toBeInTheDocument();
    fireEvent.mouseDown(document.body);
    expect(screen.queryByText("Details")).not.toBeInTheDocument();
  });

  it("uses a portal root that was added after the package was imported", () => {
    const portalRoot = document.createElement("div");
    portalRoot.id = "portal-root";
    document.body.appendChild(portalRoot);
    renderWithTheme(<Example trigger="focus" />);

    fireEvent.focus(screen.getByText("Target"));

    expect(portalRoot).toHaveTextContent("Details");
  });
});
