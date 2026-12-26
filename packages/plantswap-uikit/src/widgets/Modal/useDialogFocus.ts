import type { RefObject } from "react";
import { useCallback, useEffect, useRef } from "react";
import useLatest from "../../hooks/useLatest";

const FOCUSABLE = [
  "a[href]",
  "button:not(:disabled)",
  "input:not(:disabled)",
  "select:not(:disabled)",
  "textarea:not(:disabled)",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

const getFocusable = (dialog: HTMLElement) =>
  Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    // Not every supported browser has checkVisibility
    (element) => element.checkVisibility?.() ?? true,
  );

const keepFocusInside = (event: KeyboardEvent, dialog: HTMLElement) => {
  const focusable = getFocusable(dialog);
  const first = focusable[0] ?? dialog;
  const last = focusable[focusable.length - 1] ?? dialog;
  const active = document.activeElement;
  const isAtStart = active === first || active === dialog || active === document.body;
  const isAtEnd = active === last || active === document.body;

  if (event.shiftKey ? isAtStart : isAtEnd) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
};

interface DialogFocus {
  dialogRef: RefObject<HTMLDivElement | null>;
  /** Call this before opening, so the focus can go back to the element that has it now. */
  rememberFocus: () => void;
}

/** Moves the focus into an open dialog, keeps it there, and gives it back when the dialog closes. */
const useDialogFocus = (isOpen: boolean, onEscape: () => void): DialogFocus => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<Element | null>(null);
  const latestOnEscape = useLatest(onEscape);

  const rememberFocus = useCallback(() => {
    // One dialog can open the next, and the first opener is the one to go back to
    if (!dialogRef.current) {
      openerRef.current = document.activeElement;
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return undefined;

    // Content with autoFocus already has the focus
    if (!dialog.contains(document.activeElement)) {
      dialog.focus({ preventScroll: true });
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      const active = document.activeElement;
      // Leave the keys alone when something else has the focus, such as the dialog of a wallet
      const hasFocus = active === document.body || dialog.contains(active);
      if (event.defaultPrevented || !hasFocus) return;

      if (event.key === "Escape") {
        latestOnEscape.current();
      } else if (event.key === "Tab") {
        keepFocusInside(event, dialog);
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      // The focus falls back to the body when the dialog is removed
      if (document.activeElement === document.body && openerRef.current instanceof HTMLElement) {
        openerRef.current.focus({ preventScroll: true });
      }
    };
  }, [isOpen, latestOnEscape]);

  return { dialogRef, rememberFocus };
};

export default useDialogFocus;
