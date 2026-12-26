import type { MutableRefObject } from "react";
import { useEffect, useRef } from "react";

/** A ref to the newest value, for timers and listeners that outlive the render that made them. */
const useLatest = <T>(value: T): MutableRefObject<T> => {
  const ref = useRef(value);

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref;
};

export default useLatest;
