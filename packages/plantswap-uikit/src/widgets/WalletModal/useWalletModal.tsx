import React from "react";
import { useModal } from "../Modal";
import ConnectModal from "./ConnectModal";
import AccountModal from "./AccountModal";
import type { Login, WalletModalLabels } from "./types";

interface ReturnType {
  onPresentConnectModal: () => void;
  onPresentAccountModal: () => void;
}

/** `labels` replaces the English texts of the modals. Any that is left out stays in English. */
const useWalletModal = (
  login: Login,
  logout: () => void,
  account?: string,
  labels?: Partial<WalletModalLabels>,
): ReturnType => {
  const [onPresentConnectModal] = useModal(<ConnectModal login={login} labels={labels} />);
  const [onPresentAccountModal] = useModal(<AccountModal account={account || ""} logout={logout} labels={labels} />);
  return { onPresentConnectModal, onPresentAccountModal };
};

export default useWalletModal;
