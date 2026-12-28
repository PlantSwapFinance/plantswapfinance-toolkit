import React from "react";
import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import noop from "lodash/noop";
import { renderWithTheme } from "../../testHelpers";
import { ExpandableButton, ExpandableLabel } from "../../components/Button";
import { LabelsProvider } from "../../components/Labels";
import type { ScreenReaderLabels } from "../../components/Labels";
import { Spinner } from "../../components/Spinner";
import { Modal } from "../../widgets/Modal";
import Logo from "../../widgets/Menu/components/Logo";
import PanelFooter from "../../widgets/Menu/components/PanelFooter";

const labels: ScreenReaderLabels = {
  openSettingsMenu: "Ouvrir les paramètres",
  toggleMenu: "Ouvrir ou fermer le menu",
  homePage: "Accueil de Plant",
  closeDialog: "Fermer la fenêtre",
  goBack: "Retour",
  toggleExpandableContent: "Afficher ou masquer le contenu",
  loading: "Chargement",
};

const renderWithLabels = (value: Partial<ScreenReaderLabels>) =>
  renderWithTheme(
    <MemoryRouter>
      <LabelsProvider labels={value}>
        <Logo isPushed={false} isDark={false} togglePush={noop} href="/" />
        <Logo isPushed={false} isDark={false} togglePush={noop} href="https://plantswap.finance" />
        <PanelFooter
          isPushed={false}
          pushNav={noop}
          isDark={false}
          toggleTheme={noop}
          currentLang="FR"
          langs={[]}
          setLang={noop}
          links={[]}
        />
        <Modal title="Stake" onDismiss={noop} onBack={noop} />
        <ExpandableButton />
        <ExpandableLabel />
        <Spinner />
      </LabelsProvider>
    </MemoryRouter>,
  );

it("shows the screen reader labels of the app", () => {
  renderWithLabels(labels);

  expect(screen.getByRole("button", { name: labels.openSettingsMenu })).toBeInTheDocument();
  expect(screen.getAllByRole("button", { name: labels.toggleMenu })).toHaveLength(2);
  expect(screen.getAllByRole("link", { name: labels.homePage })).toHaveLength(2);
  expect(screen.getByRole("button", { name: labels.closeDialog })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: labels.goBack })).toBeInTheDocument();
  expect(screen.getAllByRole("button", { name: labels.toggleExpandableContent })).toHaveLength(2);
  expect(screen.getByRole("status", { name: labels.loading })).toBeInTheDocument();
});

it("keeps a label that was left out in English", () => {
  renderWithLabels({ goBack: labels.goBack });

  expect(screen.getByRole("button", { name: labels.goBack })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Close the dialog" })).toBeInTheDocument();
  expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
});
