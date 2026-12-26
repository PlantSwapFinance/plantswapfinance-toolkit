import React, { useCallback, useContext, useEffect, useRef } from "react";
import { Context } from "./ModalContext";
import type { Handler } from "./types";

const arePropsEqual = (first: object, second: object) => {
  const firstProps = first as Record<string, unknown>;
  const secondProps = second as Record<string, unknown>;
  const firstKeys = Object.keys(firstProps);
  const secondKeys = Object.keys(secondProps);

  return (
    firstKeys.length === secondKeys.length && firstKeys.every((key) => Object.is(firstProps[key], secondProps[key]))
  );
};

const DEFAULT_ID = "defaultNodeId";

const useModal = (
  modal: React.ReactNode,
  closeOnOverlayClick = true,
  updateOnPropsChange = false,
  modalId = DEFAULT_ID,
): [Handler, Handler] => {
  const { isOpen, nodeId, modalNode, setModalNode, onPresent, onDismiss, setCloseOnOverlayClick } = useContext(Context);
  const presentedNode = useRef<React.ReactNode>(null);

  const onPresentCallback = useCallback(() => {
    presentedNode.current = modal;
    setCloseOnOverlayClick(closeOnOverlayClick);
    onPresent(modal, modalId);
  }, [modal, modalId, closeOnOverlayClick, onPresent, setCloseOnOverlayClick]);

  // Hooks that were not given an id all share the default one, so it does not tell whose modal is open
  const isPresented = useCallback(
    () => isOpen && (modalId === DEFAULT_ID ? modalNode === presentedNode.current : nodeId === modalId),
    [isOpen, modalId, modalNode, nodeId],
  );

  // Updates the "modal" component if props are changed
  // Use carefully since it might result in unnecessary rerenders
  // Typically if modal is staic there is no need for updates, use when you expect props to change
  useEffect(() => {
    if (updateOnPropsChange && isPresented()) {
      const modalProps = React.isValidElement(modal) ? modal.props : undefined;
      const oldModalProps = React.isValidElement(modalNode) ? modalNode.props : undefined;
      // Props are compared shallowly so stable values update the modal without serializing React elements.
      // Callers passing new object or array props should memoize them when using updateOnPropsChange.
      if (modalProps && oldModalProps && !arePropsEqual(modalProps, oldModalProps)) {
        presentedNode.current = modal;
        setModalNode(modal);
      }
    }
  }, [updateOnPropsChange, isPresented, modal, modalNode, setModalNode]);

  useEffect(() => {
    if (isPresented()) {
      setCloseOnOverlayClick(closeOnOverlayClick);
    }
  }, [closeOnOverlayClick, isPresented, setCloseOnOverlayClick]);

  return [onPresentCallback, onDismiss];
};

export default useModal;
