import React from "react";
import { useLabels } from "../Labels/LabelsContext";
import { ChevronDownIcon, ChevronUpIcon } from "../Svg";
import Button from "./Button";
import IconButton from "./IconButton";

interface Props {
  onClick?: () => void;
  expanded?: boolean;
  children?: React.ReactNode;
}

export const ExpandableButton: React.FC<Props> = ({ onClick, expanded = false, children }) => {
  const { toggleExpandableContent } = useLabels();

  return (
    <IconButton aria-label={toggleExpandableContent} onClick={onClick}>
      {children}
      {expanded ? <ChevronUpIcon color="invertedContrast" /> : <ChevronDownIcon color="invertedContrast" />}
    </IconButton>
  );
};

export const ExpandableLabel: React.FC<Props> = ({ onClick, expanded = false, children }) => {
  const { toggleExpandableContent } = useLabels();

  return (
    <Button
      variant="text"
      aria-label={toggleExpandableContent}
      onClick={onClick}
      endIcon={expanded ? <ChevronUpIcon color="primary" /> : <ChevronDownIcon color="primary" />}
    >
      {children}
    </Button>
  );
};
