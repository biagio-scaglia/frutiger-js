import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { Modal } from './Modal';

describe('Modal', () => {
  it('does not render when isOpen is false', () => {
    render(
      <Modal isOpen={false} onClose={() => {}}>
        Modal Content
      </Modal>
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders modal dialog and title when isOpen is true', () => {
    render(
      <Modal isOpen={true} onClose={() => {}} title="Frutiger Settings">
        <p>Aero Glass Configuration</p>
      </Modal>
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Frutiger Settings')).toBeInTheDocument();
    expect(screen.getByText('Aero Glass Configuration')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const handleClose = vi.fn();
    render(
      <Modal isOpen={true} onClose={handleClose} title="Dialog">
        Body
      </Modal>
    );
    const closeBtn = screen.getByRole('button', { name: /close dialog/i });
    await userEvent.click(closeBtn);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when Escape key is pressed', async () => {
    const handleClose = vi.fn();
    render(
      <Modal isOpen={true} onClose={handleClose} title="Dialog">
        Body
      </Modal>
    );
    await userEvent.keyboard('{Escape}');
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});

describe('Modal layering and dismissal', () => {
  it('wraps Tab from the last real stop, ignoring tabindex=-1 controls', () => {
    render(
      <Modal isOpen onClose={() => {}} title="Trap">
        <button>Last</button>
        <button tabIndex={-1}>Roving</button>
      </Modal>
    );
    const last = screen.getByText('Last');
    last.focus();
    fireEvent.keyDown(last, { key: 'Tab' });
    expect(screen.getByRole('button', { name: /close dialog/i })).toHaveFocus();
  });

  it('only lets the innermost of two open dialogs handle the keyboard', () => {
    const outerClose = vi.fn();
    const innerClose = vi.fn();
    render(
      <>
        <Modal isOpen onClose={outerClose} title="Outer">
          <button>Outer action</button>
        </Modal>
        <Modal isOpen onClose={innerClose} title="Inner">
          <button>Inner action</button>
        </Modal>
      </>
    );

    const innerAction = screen.getByText('Inner action');
    innerAction.focus();
    fireEvent.keyDown(innerAction, { key: 'Tab' });
    expect(screen.getByRole('dialog', { name: 'Inner' })).toContainElement(
      document.activeElement as HTMLElement
    );

    fireEvent.keyDown(document.activeElement as HTMLElement, { key: 'Escape' });
    expect(innerClose).toHaveBeenCalledTimes(1);
    expect(outerClose).not.toHaveBeenCalled();
  });

  it('keeps body scroll locked until the last dialog closes', () => {
    const tree = (outer: boolean, inner: boolean) => (
      <>
        <Modal isOpen={outer} onClose={() => {}} title="Outer">
          a
        </Modal>
        <Modal isOpen={inner} onClose={() => {}} title="Inner">
          b
        </Modal>
      </>
    );
    const { rerender } = render(tree(true, true));
    rerender(tree(false, true));
    expect(document.body.style.overflow).toBe('hidden');
    rerender(tree(false, false));
    expect(document.body.style.overflow).toBe('');
  });

  it('does not close when a press inside the dialog is released on the backdrop', () => {
    const handleClose = vi.fn();
    render(
      <Modal isOpen onClose={handleClose} title="Drag">
        Body
      </Modal>
    );
    const overlay = screen.getByTestId('fj-modal-overlay');

    fireEvent.mouseDown(screen.getByRole('dialog'));
    fireEvent.click(overlay);
    expect(handleClose).not.toHaveBeenCalled();

    fireEvent.mouseDown(overlay);
    fireEvent.click(overlay);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('renders the footer slot', () => {
    render(
      <Modal isOpen onClose={() => {}} footer={<button>Save</button>}>
        Body
      </Modal>
    );
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });
});
