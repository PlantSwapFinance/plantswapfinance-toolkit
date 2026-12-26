import type { Scales } from "../../types/scales";

export { scales } from "../../types/scales";
export type Scale = Scales;

export const variants = {
  ROUND: "round",
  FLAT: "flat",
} as const;

export type Variant = (typeof variants)[keyof typeof variants];

export interface ProgressProps {
  variant?: Variant;
  scale?: Scale;
  primaryStep?: number;
  secondaryStep?: number;
  showProgressSprout?: boolean;
}
