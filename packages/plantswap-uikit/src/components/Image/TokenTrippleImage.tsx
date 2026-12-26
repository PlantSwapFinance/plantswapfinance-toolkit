import React from "react";
import type { TokenTrippleImageProps } from "./types";
import { variants } from "./types";
import { StyledThirdImage } from "./styles";
import TokenPairImage from "./TokenPairImage";

const TokenTrippleImage: React.FC<TokenTrippleImageProps> = ({
  thirdSrc,
  width,
  variant = variants.DEFAULT,
  thirdImageProps = {},
  ...props
}) => {
  const thirdImageSize = Math.floor(width / 2);

  return (
    <TokenPairImage width={width} variant={variant} {...props}>
      <StyledThirdImage
        variant={variant}
        src={thirdSrc}
        width={thirdImageSize}
        height={thirdImageSize}
        {...thirdImageProps}
      />
    </TokenPairImage>
  );
};

export default TokenTrippleImage;
