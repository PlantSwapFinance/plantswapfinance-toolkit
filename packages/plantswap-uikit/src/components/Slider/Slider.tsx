import type { ChangeEvent } from "react";
import React from "react";
import { Box } from "../Box";
import { StyledInput, SliderLabel, SliderLabelContainer } from "./styles";
import type SliderProps from "./types";

const Slider: React.FC<SliderProps> = ({
  name,
  min,
  max,
  value,
  onValueChanged,
  valueLabel,
  step = "any",
  disabled = false,
  ...props
}) => {
  const handleChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
    onValueChanged(parseFloat(target.value));
  };

  const range = max - min;
  const progressPercentage = range > 0 ? Math.min(100, Math.max(0, ((value - min) / range) * 100)) : 0;
  const isMax = value === max;
  const displayValueLabel = isMax ? "MAX" : valueLabel;
  return (
    <Box position="relative" height="48px" {...props}>
      <StyledInput
        name={name}
        type="range"
        min={min}
        max={max}
        value={value}
        step={step}
        onChange={handleChange}
        progress={progressPercentage}
        isMax={isMax}
        disabled={disabled}
      />
      {valueLabel && (
        <SliderLabelContainer>
          <SliderLabel progress={`${progressPercentage}%`}>{displayValueLabel}</SliderLabel>
        </SliderLabelContainer>
      )}
    </Box>
  );
};

export default Slider;
