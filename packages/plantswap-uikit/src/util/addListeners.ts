type Listeners = {
  [Type in keyof HTMLElementEventMap]?: (event: HTMLElementEventMap[Type]) => void;
};

/** Adds the listeners and returns the function that removes those same listeners. */
const addListeners = (target: EventTarget | null | undefined, listeners: Listeners): (() => void) => {
  const entries = Object.entries(listeners) as [string, EventListener][];
  entries.forEach(([type, listener]) => target?.addEventListener(type, listener));

  return () => entries.forEach(([type, listener]) => target?.removeEventListener(type, listener));
};

export default addListeners;
