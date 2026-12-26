import React, { useEffect, useRef, useState } from "react";
import styled, { css } from "styled-components";
import onFirstVisible from "./onFirstVisible";
import Wrapper from "./Wrapper";
import type { ImageProps } from "./types";

const fillWrapper = css`
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  width: 100%;
`;

const StyledImage = styled.img`
  ${fillWrapper}
`;

const Placeholder = styled.div`
  ${fillWrapper}
`;

const Image: React.FC<ImageProps> = ({ src, alt, width, height, ...props }) => {
  const imgRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!imgRef.current) return undefined;

    return onFirstVisible(imgRef.current, () => setIsLoaded(true));
  }, [src]);

  return (
    <Wrapper ref={imgRef} height={height} width={width} {...props}>
      {isLoaded ? <StyledImage src={src} alt={alt} /> : <Placeholder />}
    </Wrapper>
  );
};

export default Image;
