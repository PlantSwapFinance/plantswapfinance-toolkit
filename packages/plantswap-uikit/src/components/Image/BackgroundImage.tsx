import React, { useEffect, useRef } from "react";
import styled from "styled-components";
import onFirstVisible from "./onFirstVisible";
import Wrapper from "./Wrapper";
import type { ImageProps } from "./types";

const StyledBackgroundImage = styled(Wrapper)`
  background-repeat: no-repeat;
  background-size: contain;
`;

const BackgroundImage: React.FC<ImageProps> = ({ src, width, height, ...props }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const div = ref.current;

    if (!div) return undefined;

    return onFirstVisible(div, () => {
      div.style.backgroundImage = `url("${src}")`;
    });
  }, [src]);

  return <StyledBackgroundImage ref={ref} width={width} height={height} {...props} />;
};

export default BackgroundImage;
