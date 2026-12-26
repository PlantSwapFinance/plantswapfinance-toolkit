import { fireEvent, renderHook } from "@testing-library/react";
import { useParticleBurst } from "../../hooks";

const imgSrc = "sprout.svg";
const getParticles = () => document.querySelectorAll("particle").length;

describe("useParticleBurst", () => {
  let button: HTMLButtonElement;
  const animate = jest.fn<object, [Keyframe[]]>(() => ({}));

  beforeEach(() => {
    jest.useFakeTimers();
    animate.mockClear();
    Object.assign(HTMLElement.prototype, { animate });
    document.body.innerHTML = '<button class="burst">Harvest</button>';
    button = document.body.querySelector("button") as HTMLButtonElement;
  });

  afterEach(() => {
    jest.useRealTimers();
    Reflect.deleteProperty(HTMLElement.prototype, "animate");
    Object.assign(window, { scrollY: 0 });
  });

  it("bursts from the pointer when the page is scrolled", () => {
    Object.assign(window, { scrollY: 900 });
    renderHook(() => useParticleBurst({ imgSrc, selector: ".burst", numberOfParticles: 1 }));

    fireEvent.click(button, { clientX: 20, clientY: 40 });

    expect(animate.mock.calls[0][0][0].transform).toContain("translate(20px, 40px)");
  });

  it("handles repeated keyboard clicks", () => {
    renderHook(() => useParticleBurst({ imgSrc, selector: ".burst", numberOfParticles: 2 }));

    fireEvent.click(button);
    fireEvent.click(button);
    jest.runAllTimers();

    expect(getParticles()).toBe(4);
  });

  it("handles a keyboard click without a selector", () => {
    renderHook(() => useParticleBurst({ imgSrc, numberOfParticles: 2 }));

    fireEvent.click(button);

    expect(getParticles()).toBe(2);
  });

  it("keeps the debounce when the component renders", () => {
    const { rerender } = renderHook(() =>
      useParticleBurst({ imgSrc, selector: ".burst", numberOfParticles: 1, disableWhen: () => false }),
    );

    fireEvent.click(button, { clientX: 1, clientY: 1 });
    rerender();
    fireEvent.click(button, { clientX: 1, clientY: 1 });

    expect(getParticles()).toBe(1);
  });

  it("stops listening and drops the pending burst on unmount", () => {
    const { unmount } = renderHook(() => useParticleBurst({ imgSrc, selector: ".burst", numberOfParticles: 1 }));

    fireEvent.click(button, { clientX: 1, clientY: 1 });
    fireEvent.click(button, { clientX: 1, clientY: 1 });
    button.className = "";
    unmount();
    jest.runAllTimers();
    fireEvent.click(button, { clientX: 1, clientY: 1 });

    expect(getParticles()).toBe(1);
  });
});
