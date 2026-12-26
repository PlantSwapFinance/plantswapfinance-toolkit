/** The two sizes most form controls and labels come in. */
export const scales = {
  SM: "sm",
  MD: "md",
} as const;

export type Scales = (typeof scales)[keyof typeof scales];
