import React from "react";
import { useTheme } from "styled-components";
import WordmarkPaths from "../Svg/WordmarkPaths";
import type { EndPageProps } from "./types";

const EndPage: React.FC<EndPageProps> = (props) => {
  const { isDark } = useTheme();

  return (
    <svg viewBox="0 0 680 155" {...props}>
      <WordmarkPaths isDark={isDark} />
    </svg>
  );
};

export default EndPage;
