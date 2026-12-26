import type { ReactNode } from "react";
import type { SpaceProps } from "styled-system";
import type { Scales } from "../../types/scales";

export { scales } from "../../types/scales";
export type Scale = Scales;

export const variants = {
  PRIMARY: "primary",
  SECONDARY: "secondary",
  SUCCESS: "success",
  TEXTDISABLED: "textDisabled",
  TEXTSUBTLE: "textSubtle",
  BINANCE: "binance",
  PLANTSWAP: "plantswap",
  APESWAP: "Apeswap",
  GOOSE: "goose",
  CAFESWAP: "cafeswap",
  FAILURE: "failure",
  WARNING: "warning",
} as const;

export type Variant = (typeof variants)[keyof typeof variants];

export interface TagProps extends SpaceProps {
  variant?: Variant;
  scale?: Scale;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  outline?: boolean;
  children?: ReactNode;
}
