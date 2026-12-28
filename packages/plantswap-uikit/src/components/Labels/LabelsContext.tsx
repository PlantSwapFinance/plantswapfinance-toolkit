import React, { createContext, useContext, useMemo } from "react";
import type { ScreenReaderLabels } from "./types";

const defaultLabels: ScreenReaderLabels = {
  openSettingsMenu: "Open settings menu",
  toggleMenu: "Toggle menu",
  homePage: "Plant home page",
  closeDialog: "Close the dialog",
  goBack: "Go back",
  toggleExpandableContent: "Hide or show expandable content",
  loading: "Loading",
};

const LabelsContext = createContext<ScreenReaderLabels>(defaultLabels);

interface LabelsProviderProps {
  labels: Partial<ScreenReaderLabels>;
  children?: React.ReactNode;
}

/** Replaces the English screen reader labels of the components below it. Any that is left out stays in English. */
export const LabelsProvider: React.FC<LabelsProviderProps> = ({ labels, children }) => {
  const value = useMemo(() => ({ ...defaultLabels, ...labels }), [labels]);

  return <LabelsContext.Provider value={value}>{children}</LabelsContext.Provider>;
};

export const useLabels = (): ScreenReaderLabels => useContext(LabelsContext);
