import type { SpaceProps } from "styled-system";
import type { Scales } from "../../types/scales";

export { scales } from "../../types/scales";
export type { Scales } from "../../types/scales";

export type RadioTheme = {
  handleBackground: string;
};

export interface RadioProps extends SpaceProps {
  scale?: Scales;
}
