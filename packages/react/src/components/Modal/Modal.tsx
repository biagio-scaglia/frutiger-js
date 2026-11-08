import React, { useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { IconClose } from '../../icons';
import { useModalLayer } from '../../utils/useModalLayer';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  closeOnOverlayClick?: boolean;
  closeOnEsc?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  className,
  closeOnOverlayClick = true,
  closeOnEsc = true,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const pressStartedInDialogRef = useRef(false);
  const titleId = useId();

  useModalLayer(modalRef, isOpen, closeOnEsc ? onClose : undefined);

  if (!isOpen || typeof document === 'undefined') return null;

  const handleOverlayMouseDown = (e: React.MouseEvent) => {
    pressStartedInDialogRef.current = e.target !== e.currentTarget;
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    // Selecting text and releasing the mouse over the backdrop must not dismiss the dialog.
    const startedInDialog = pressStartedInDialogRef.current;
    pressStartedInDialogRef.current = false;
    if (closeOnOverlayClick && e.target === e.currentTarget && !startedInDialog) {
      onClose();
    }
  };

  return createPortal(
    <div
      className="fj-modal-overlay"
      onMouseDown={handleOverlayMouseDown}
      onClick={handleOverlayClick}
      data-testid="fj-modal-overlay"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : 'Dialog'}
        className={cn('fj-modal', className)}
      >
        <div className="fj-modal__header">
          {title ? (
            <h2 id={titleId} className="fj-modal__title">
              {title}
            </h2>
          ) : (
            <span className="fj-modal__title" aria-hidden="true" />
          )}
          <button
            type="button"
            className="fj-modal__close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <IconClose size={18} />
          </button>
        </div>
        <div className="fj-modal__body">{children}</div>
        {footer && <div className="fj-modal__footer">{footer}</div>}
      </div>
    </div>,
    document.body
  );
};

Modal.displayName = 'Modal';

export const Dialog = Modal;
