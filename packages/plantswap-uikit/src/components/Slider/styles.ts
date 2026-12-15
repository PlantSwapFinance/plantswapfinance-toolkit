import styled from "styled-components";
import Text from "../Text/Text";
import filterDomProps from "../../util/filterDomProps";

interface SliderLabelProps {
  progress: string;
}

interface StyledInputProps {
  progress: number;
  isMax: boolean;
}

const THUMB_SIZE = 20;

const thumbStyles = `
  -webkit-appearance: none;
  appearance: none;
  box-sizing: border-box;
  width: ${THUMB_SIZE}px;
  height: ${THUMB_SIZE}px;
  border-radius: 50%;
  border-width: 3px;
  border-style: solid;
  cursor: pointer;
  transition: transform 150ms ease, box-shadow 150ms ease;
`;

export const SliderLabelContainer = styled.div`
  position: absolute;
  bottom: 0;
  left: ${THUMB_SIZE / 2}px;
  width: calc(100% - ${THUMB_SIZE}px);
`;

export const SliderLabel = styled(Text)<SliderLabelProps>`
  position: absolute;
  bottom: 0;
  left: ${({ progress }) => progress};
  transform: translateX(-50%);
  min-width: 24px;
  font-size: 12px;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
`;

export const StyledInput = styled.input.withConfig(filterDomProps)<StyledInputProps>`
  -webkit-appearance: none;
  appearance: none;
  display: block;
  width: 100%;
  height: ${THUMB_SIZE}px;
  margin: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
  outline: none;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &::-webkit-slider-runnable-track {
    height: 8px;
    border-radius: 4px;
    background: linear-gradient(
      to right,
      ${({ theme }) => theme.colors.primary} ${({ progress }) => progress}%,
      ${({ theme }) => theme.colors.inputSecondary} ${({ progress }) => progress}%
    );
  }

  &::-moz-range-track {
    height: 8px;
    border-radius: 4px;
    background: ${({ theme }) => theme.colors.inputSecondary};
  }

  &::-moz-range-progress {
    height: 8px;
    border-radius: 4px;
    background: ${({ theme }) => theme.colors.primary};
  }

  &::-webkit-slider-thumb {
    ${thumbStyles}
    margin-top: -6px;
    background: ${({ theme, isMax }) => (isMax ? theme.colors.success : theme.colors.background)};
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
  }

  &::-moz-range-thumb {
    ${thumbStyles}
    background: ${({ theme, isMax }) => (isMax ? theme.colors.success : theme.colors.background)};
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
  }

  &:not(:disabled):hover::-webkit-slider-thumb {
    transform: scale(1.1);
  }

  &:not(:disabled):hover::-moz-range-thumb {
    transform: scale(1.1);
  }

  &:focus-visible::-webkit-slider-thumb {
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.primary}40;
  }

  &:focus-visible::-moz-range-thumb {
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.primary}40;
  }
`;
