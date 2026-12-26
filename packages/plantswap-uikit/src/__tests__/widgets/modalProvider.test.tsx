import React, { useState } from "react";
import { fireEvent, screen } from "@testing-library/react";
import { renderWithTheme } from "../../testHelpers";
import { Modal, ModalProvider, useModal } from "../../widgets/Modal";
import type { InjectedModalProps } from "../../widgets/Modal";

interface ExampleProps extends InjectedModalProps {
  title: string;
  count?: number;
}

const ExampleModal: React.FC<ExampleProps> = ({ title, count = 0, onDismiss }) => (
  <Modal title={title} onDismiss={onDismiss}>
    <button type="button">Count {count}</button>
  </Modal>
);

const Opener: React.FC<{ name: string; closeOnOverlayClick?: boolean; update?: boolean }> = ({
  name,
  closeOnOverlayClick = true,
  update = false,
}) => {
  const [count, setCount] = useState(0);
  const [onPresent] = useModal(<ExampleModal title={name} count={count} />, closeOnOverlayClick, update);

  return (
    <>
      <button type="button" onClick={onPresent}>
        Open {name}
      </button>
      <button type="button" onClick={() => setCount(count + 1)}>
        Add {name}
      </button>
    </>
  );
};

const open = (name: string) => {
  const opener = screen.getByText(`Open ${name}`);
  opener.focus();
  fireEvent.click(opener);
};
const pressKey = (key: string, shiftKey = false) =>
  fireEvent.keyDown(document.activeElement ?? document.body, { key, shiftKey });

describe("ModalProvider", () => {
  it("names the dialog after its title", () => {
    renderWithTheme(
      <ModalProvider>
        <Opener name="Stake" />
      </ModalProvider>,
    );
    open("Stake");

    expect(screen.getByRole("dialog", { name: "Stake" })).toBeInTheDocument();
  });

  it("closes on Escape and gives the focus back", () => {
    renderWithTheme(
      <ModalProvider>
        <Opener name="Stake" />
      </ModalProvider>,
    );
    open("Stake");
    expect(screen.getByText("Open Stake")).not.toHaveFocus();
    pressKey("Escape");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText("Open Stake")).toHaveFocus();
  });

  it("keeps the Tab key inside the dialog", () => {
    renderWithTheme(
      <ModalProvider>
        <Opener name="Stake" />
      </ModalProvider>,
    );
    open("Stake");
    const last = screen.getByText("Count 0");
    const first = screen.getByLabelText("Close the dialog");

    pressKey("Tab", true);
    expect(last).toHaveFocus();
    pressKey("Tab");
    expect(first).toHaveFocus();
  });

  it("leaves Escape to other dialogs that have the focus", () => {
    renderWithTheme(
      <ModalProvider>
        <Opener name="Stake" />
      </ModalProvider>,
    );
    open("Stake");
    screen.getByText("Add Stake").focus();
    pressKey("Escape");

    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("only uses the overlay setting of the modal that is open", () => {
    renderWithTheme(
      <ModalProvider>
        <Opener name="Approve" closeOnOverlayClick={false} />
        <Opener name="Stake" />
      </ModalProvider>,
    );

    open("Approve");
    fireEvent.click(screen.getByRole("presentation"));
    pressKey("Escape");
    expect(screen.getByRole("dialog", { name: "Approve" })).toBeInTheDocument();

    open("Stake");
    fireEvent.click(screen.getByRole("presentation"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("updates the props of the open modal, not of another one without an id", () => {
    renderWithTheme(
      <ModalProvider>
        <Opener name="Approve" update />
        <Opener name="Stake" update />
      </ModalProvider>,
    );
    open("Approve");
    fireEvent.click(screen.getByText("Add Stake"));
    fireEvent.click(screen.getByText("Add Approve"));
    fireEvent.click(screen.getByText("Add Approve"));

    expect(screen.getByRole("dialog", { name: "Approve" })).toHaveTextContent("Count 2");
  });

  it("names the back button", () => {
    renderWithTheme(<Modal title="Stake" onBack={() => {}} />);

    expect(screen.getByRole("button", { name: "Go back" })).toBeInTheDocument();
  });
});
