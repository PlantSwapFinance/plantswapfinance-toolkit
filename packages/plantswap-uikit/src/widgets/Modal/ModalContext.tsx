import React, { createContext, useCallback, useMemo, useState } from "react";
import styled from "styled-components";
import Overlay from "../../components/Overlay/Overlay";
import useDialogFocus from "./useDialogFocus";
import type { Handler, InjectedProps } from "./types";

interface ModalsContext {
  isOpen: boolean;
  nodeId: string;
  modalNode: React.ReactNode;
  setModalNode: React.Dispatch<React.SetStateAction<React.ReactNode>>;
  onPresent: (node: React.ReactNode, newNodeId: string) => void;
  onDismiss: Handler;
  setCloseOnOverlayClick: React.Dispatch<React.SetStateAction<boolean>>;
}

const ModalWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: ${({ theme }) => theme.zIndices.modal - 1};

  &:focus {
    outline: none;
  }
`;

export const Context = createContext<ModalsContext>({
  isOpen: false,
  nodeId: "",
  modalNode: null,
  setModalNode: () => null,
  onPresent: () => null,
  onDismiss: () => null,
  setCloseOnOverlayClick: () => true,
});

interface ModalProviderProps {
  children?: React.ReactNode;
}

const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalNode, setModalNode] = useState<React.ReactNode>();
  const [nodeId, setNodeId] = useState("");
  const [closeOnOverlayClick, setCloseOnOverlayClick] = useState(true);

  const handleDismiss = useCallback(() => {
    setModalNode(undefined);
    setIsOpen(false);
    setNodeId("");
  }, []);

  const handleOverlayDismiss = () => {
    if (closeOnOverlayClick) {
      handleDismiss();
    }
  };

  const { dialogRef, rememberFocus } = useDialogFocus(isOpen, handleOverlayDismiss);

  const handlePresent = useCallback(
    (node: React.ReactNode, newNodeId: string) => {
      rememberFocus();
      setModalNode(node);
      setIsOpen(true);
      setNodeId(newNodeId);
    },
    [rememberFocus],
  );

  // Memoised so consumers of the context are not re-rendered on every render of
  // the provider.
  const contextValue = useMemo(
    () => ({
      isOpen,
      nodeId,
      modalNode,
      setModalNode,
      onPresent: handlePresent,
      onDismiss: handleDismiss,
      setCloseOnOverlayClick,
    }),
    [isOpen, nodeId, modalNode, handlePresent, handleDismiss],
  );

  return (
    <Context.Provider value={contextValue}>
      {isOpen && (
        <ModalWrapper ref={dialogRef} tabIndex={-1}>
          <Overlay show onClick={handleOverlayDismiss} />
          {React.isValidElement(modalNode) &&
            React.cloneElement(modalNode as React.ReactElement<InjectedProps>, {
              onDismiss: handleDismiss,
            })}
        </ModalWrapper>
      )}
      {children}
    </Context.Provider>
  );
};

export default ModalProvider;
