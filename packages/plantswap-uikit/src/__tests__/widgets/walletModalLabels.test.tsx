import React from "react";
import { screen } from "@testing-library/react";
import noop from "lodash/noop";
import { renderWithTheme } from "../../testHelpers";
import AccountModal from "../../widgets/WalletModal/AccountModal";
import ConnectModal from "../../widgets/WalletModal/ConnectModal";

it("shows the labels of the app in ConnectModal", () => {
  renderWithTheme(<ConnectModal login={noop} labels={{ connectWallet: "Connecter un portefeuille", more: "Plus" }} />);

  expect(screen.getByRole("dialog", { name: "Connecter un portefeuille" })).toBeTruthy();
  expect(screen.getByText("Plus")).toBeTruthy();
  // A label that was left out stays in English
  expect(screen.getByText("Learn How to Connect")).toBeTruthy();
});

it("shows the labels of the app in AccountModal", () => {
  renderWithTheme(<AccountModal account="0x0" logout={noop} labels={{ yourWallet: "Votre portefeuille" }} />);

  expect(screen.getByText("Votre portefeuille")).toBeTruthy();
  expect(screen.getByText("Logout")).toBeTruthy();
});
