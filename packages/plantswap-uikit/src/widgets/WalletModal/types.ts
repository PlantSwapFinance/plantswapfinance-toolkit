import type { FC } from "react";
import type { SvgProps } from "../../components/Svg/types";

export enum ConnectorNames {
  Injected = "injected",
  WalletConnect = "walletconnect",
  BSC = "bsc",
}

export type Login = (connectorId: ConnectorNames) => void;

/** The texts of the wallet modals, so an app can show them in its own language. */
export interface WalletModalLabels {
  connectWallet: string;
  more: string;
  noWallet: string;
  learnHowToConnect: string;
  yourWallet: string;
  viewOnBscScan: string;
  copyAddress: string;
  copied: string;
  logout: string;
}

export interface Config {
  title: string;
  icon: FC<SvgProps>;
  connectorId: ConnectorNames;
  priority: number;
}
