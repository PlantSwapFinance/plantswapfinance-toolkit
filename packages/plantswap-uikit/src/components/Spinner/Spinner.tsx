import React from "react";
import styled, { keyframes } from "styled-components";
import { SproutIcon } from "../Svg";
import type { SpinnerProps } from "./types";

const rotate = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const pulse = keyframes`
  0%, 100% {
    transform: scale(0.9);
    opacity: 0.8;
  }
  50% {
    transform: scale(1);
    opacity: 1;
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

const Ring = styled.div`
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  border-radius: 50%;
  border: max(2px, 6%) solid ${({ theme }) => theme.colors.inputSecondary};
  border-top-color: ${({ theme }) => theme.colors.primary};
  animation: ${rotate} 1s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 3s;
  }
`;

const Sprout = styled(SproutIcon)`
  animation: ${pulse} 1.6s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Spinner: React.FC<SpinnerProps> = ({ size = 48 }) => (
  <Container $size={size} role="status" aria-label="Loading">
    <Ring />
    <Sprout width={`${size * 0.5}px`} />
  </Container>
);

export default Spinner;
