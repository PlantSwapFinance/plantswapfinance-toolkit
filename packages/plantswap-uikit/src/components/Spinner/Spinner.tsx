import React from "react";
import styled, { css, keyframes } from "styled-components";
import { useLabels } from "../Labels/LabelsContext";
import { SproutIcon } from "../Svg";
import type { SpinnerProps } from "./types";

const LEAF_COUNT = 10;
const OUTLINE = "#4D2419";

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const leafPulse = keyframes`
  0%, 100% {
    transform: scale(0.8);
    opacity: 0.55;
  }
  50% {
    transform: scale(1.1);
    opacity: 1;
  }
`;

const sway = keyframes`
  0%, 100% {
    transform: rotate(-5deg) scale(1);
  }
  50% {
    transform: rotate(5deg) scale(1.05);
  }
`;

const reducedMotion = css`
  @media (prefers-reduced-motion: reduce) {
    animation-duration: 8s;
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

const Disc = styled.div`
  position: absolute;
  inset: 17%;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.input};
  box-shadow:
    inset 0 -4px 0 rgba(0, 0, 0, 0.08),
    0 0 0 2px ${({ theme }) => (theme.isDark ? theme.colors.primary : OUTLINE)};
`;

const Wreath = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  animation: ${spin} 4.5s linear infinite;
  ${reducedMotion}
`;

const Leaf = styled.g`
  transform-box: fill-box;
  transform-origin: center;
  animation: ${leafPulse} 1.6s ease-in-out infinite;
  ${reducedMotion}
`;

const Plant = styled.div`
  position: relative;
  display: flex;
  transform-origin: 50% 100%;
  animation: ${sway} 2.2s ease-in-out infinite;
  ${reducedMotion}
`;

const leaves = Array.from({ length: LEAF_COUNT }, (_, i) => i);

const Spinner: React.FC<SpinnerProps> = ({ size = 112 }) => {
  const { loading } = useLabels();

  return (
    <Container $size={size} role="status" aria-label={loading}>
      <Disc />
      <Wreath viewBox="-50 -50 100 100" aria-hidden="true">
        {leaves.map((i) => (
          <g key={i} transform={`rotate(${(360 / LEAF_COUNT) * i}) translate(0 -43)`}>
            <Leaf style={{ animationDelay: `${(-1.6 / LEAF_COUNT) * i}s` }}>
              <path
                d="M0 -7 C6 -3 6 4 0 8 C-6 4 -6 -3 0 -7Z"
                fill={i % 2 ? "#399349" : "#47B85B"}
                stroke={OUTLINE}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M0 -4 V6" stroke={OUTLINE} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
            </Leaf>
          </g>
        ))}
      </Wreath>
      <Plant>
        <SproutIcon width={`${size * 0.42}px`} />
      </Plant>
    </Container>
  );
};

export default Spinner;
