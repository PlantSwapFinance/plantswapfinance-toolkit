import type { ReactNode } from "react";
import React from "react";
import Svg from "./Svg";
import type { SvgProps } from "./types";

/**
 * Makes an icon component out of its shapes. Mark the call as pure where the icon is
 * defined, so bundlers can still drop the icons an app does not use.
 */
const createIcon = (viewBox: string, shapes: ReactNode): React.FC<SvgProps> => {
  const Icon: React.FC<SvgProps> = (props) => (
    <Svg viewBox={viewBox} {...props}>
      {shapes}
    </Svg>
  );

  return Icon;
};

export default createIcon;
