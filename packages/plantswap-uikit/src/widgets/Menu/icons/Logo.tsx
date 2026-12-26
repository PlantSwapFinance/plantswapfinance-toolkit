import React from "react";
import Svg from "../../../components/Svg/Svg";
import WordmarkPaths from "../../../components/Svg/WordmarkPaths";
import type { SvgProps } from "../../../components/Svg/types";

interface LogoProps extends SvgProps {
  isDark: boolean;
}

const Logo: React.FC<LogoProps> = ({ isDark, ...props }) => (
  <Svg viewBox="0 0 680 155" {...props}>
    <WordmarkPaths isDark={isDark} />
  </Svg>
);

export default React.memo(Logo);
