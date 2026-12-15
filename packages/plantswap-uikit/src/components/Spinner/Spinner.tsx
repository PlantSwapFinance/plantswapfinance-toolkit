import React from "react";
import styled, { css, keyframes } from "styled-components";
import { SproutIcon } from "../Svg";
import type { SpinnerProps } from "./types";

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const spinReverse = keyframes`
  to {
    transform: rotate(-360deg);
  }
`;

const glow = keyframes`
  0%, 100% {
    transform: scale(0.85);
    opacity: 0.35;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.8;
  }
`;

const grow = keyframes`
  0% {
    transform: scale(0.55) translateY(8%);
    opacity: 0;
  }
  45%, 70% {
    transform: scale(1) translateY(0);
    opacity: 1;
  }
  100% {
    transform: scale(1.06) translateY(-2%);
    opacity: 0;
  }
`;

const reducedMotion = css`
  @media (prefers-reduced-motion: reduce) {
    animation-duration: 6s;
  }
`;

const Container = styled.div<{ $size: number }>`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
`;

const Glow = styled.div`
  position: absolute;
  inset: 18%;
  border-radius: 50%;
  background: radial-gradient(circle, ${({ theme }) => theme.colors.success} 0%, transparent 70%);
  animation: ${glow} 2.4s ease-in-out infinite;
  ${reducedMotion}
`;

const Track = styled.div<{ $inset: string }>`
  position: absolute;
  inset: ${({ $inset }) => $inset};
  border-radius: 50%;
  box-shadow: inset 0 0 0 max(1px, 3%) ${({ theme }) => theme.colors.inputSecondary};
  opacity: 0.6;
`;

const arcMask = "radial-gradient(farthest-side, transparent calc(100% - max(2px, 7%)), #000 calc(100% - max(2px, 7%)))";

const Orbit = styled.div<{ $inset: string; $reverse?: boolean; $duration: string }>`
  position: absolute;
  inset: ${({ $inset }) => $inset};
  animation: ${({ $reverse }) => ($reverse ? spinReverse : spin)} ${({ $duration }) => $duration} linear infinite;
  ${reducedMotion}
`;

const Arc = styled.div<{ $from: string; $to: string; $span: number }>`
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    transparent ${({ $span }) => 360 - $span}deg,
    ${({ $from }) => $from} ${({ $span }) => 360 - $span * 0.35}deg,
    ${({ $to }) => $to} 360deg
  );
  -webkit-mask: ${arcMask};
  mask: ${arcMask};
`;

const Head = styled.div<{ $color: string }>`
  position: absolute;
  top: 0;
  left: 50%;
  width: max(4px, 9%);
  aspect-ratio: 1;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  box-shadow: 0 0 8px 1px ${({ $color }) => $color};
  transform: translate(-50%, 0);
`;

const Sprout = styled(SproutIcon)`
  position: relative;
  transform-origin: 50% 100%;
  animation: ${grow} 2.4s ease-in-out infinite;
  ${reducedMotion}
`;

const Spinner: React.FC<SpinnerProps> = ({ size = 56 }) => (
  <Container $size={size} role="status" aria-label="Loading">
    <Glow />
    <Track $inset="0" />
    <Track $inset="16%" />
    <Orbit $inset="0" $duration="1.5s">
      <Arc $from="rgba(57, 147, 73, 0.3)" $to="#47B85B" $span={250} />
      <Head $color="#47B85B" />
    </Orbit>
    <Orbit $inset="16%" $duration="2.2s" $reverse>
      <Arc $from="rgba(255, 203, 92, 0.25)" $to="#FFCB5C" $span={120} />
      <Head $color="#FFCB5C" />
    </Orbit>
    <Sprout width={`${size * 0.34}px`} />
  </Container>
);

export default Spinner;
