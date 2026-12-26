import { useEffect } from "react";
import useLatest from "./useLatest";

const PATTERN = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight"];

const useKonamiCheatCode = (matchedCodeHandler: () => void): void => {
  const latestHandler = useLatest(matchedCodeHandler);

  useEffect(() => {
    let lastKeys: string[] = [];

    const onKeyUpHandler = ({ key }: KeyboardEvent) => {
      lastKeys = [...lastKeys, key].slice(-PATTERN.length);

      if (PATTERN.every((patternKey, index) => patternKey === lastKeys[index])) {
        lastKeys = [];
        latestHandler.current();
      }
    };

    document.addEventListener("keyup", onKeyUpHandler);
    return () => document.removeEventListener("keyup", onKeyUpHandler);
  }, [latestHandler]);
};

export default useKonamiCheatCode;
