import observerOptions from "./options";

/** Runs the callback once, when the element comes near the viewport. Returns a function that stops watching. */
const onFirstVisible = (element: Element, callback: () => void): (() => void) => {
  const observer = new IntersectionObserver((entries) => {
    if (entries.some(({ isIntersecting }) => isIntersecting)) {
      callback();
      observer.disconnect();
    }
  }, observerOptions);
  observer.observe(element);

  return () => observer.disconnect();
};

export default onFirstVisible;
