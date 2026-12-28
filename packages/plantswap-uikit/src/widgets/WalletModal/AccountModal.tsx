import React from "react";
import Button from "../../components/Button/Button";
import Text from "../../components/Text/Text";
import LinkExternal from "../../components/Link/LinkExternal";
import Flex from "../../components/Box/Flex";
import { Modal } from "../Modal";
import CopyToClipboard from "./CopyToClipboard";
import { connectorLocalStorageKey } from "./config";
import defaultLabels from "./labels";
import type { WalletModalLabels } from "./types";

interface Props {
  account: string;
  logout: () => void;
  onDismiss?: () => void;
  labels?: Partial<WalletModalLabels>;
}

const AccountModal: React.FC<Props> = ({ account, logout, onDismiss = () => null, labels }) => {
  const { yourWallet, viewOnBscScan, copyAddress, copied, logout: logoutLabel } = { ...defaultLabels, ...labels };

  return (
    <Modal title={yourWallet} onDismiss={onDismiss}>
      <Text
        fontSize="20px"
        bold
        style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginBottom: "8px" }}
      >
        {account}
      </Text>
      <Flex mb="32px">
        <LinkExternal small href={`https://bscscan.com/address/${account}`} mr="16px">
          {viewOnBscScan}
        </LinkExternal>
        <CopyToClipboard toCopy={account} copiedLabel={copied}>
          {copyAddress}
        </CopyToClipboard>
      </Flex>
      <Flex justifyContent="center">
        <Button
          scale="sm"
          variant="secondary"
          onClick={() => {
            logout();
            window.localStorage.removeItem(connectorLocalStorageKey);
            onDismiss();
          }}
        >
          {logoutLabel}
        </Button>
      </Flex>
    </Modal>
  );
};

export default AccountModal;
