import React, { useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { useModalLayer } from '../../utils/useModalLayer';

export type DrawerPlacement = 'left' | 'right' | 'bottom';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  placement?: DrawerPlacement;
  title?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  closeOnOverlayClick?: boolean;
  closeOnEsc?: boolean;
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  placement = 'right',
  title,
  children,
  footer,
  className,
  closeOnOverlayClick = true,
  closeOnEsc = true,
}) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useModalLayer(drawerRef, isOpen, closeOnEsc ? onClose : undefined);

  if (!isOpen || typeof document === 'undefined') return null;

  // Portalled: a glass ancestor with backdrop-filter would otherwise contain position: fixed.
  return createPortal(
    <>
      <div
        className="fj-drawer-overlay"
        onClick={closeOnOverlayClick ? onClose : undefined}
        aria-hidden="true"
      />
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : 'Drawer'}
        className={cn('fj-drawer', `fj-drawer--${placement}`, className)}
      >
        <div className="fj-drawer__header">
          {title ? (
            <h3 id={titleId} className="fj-drawer__title">
              {title}
            </h3>
          ) : (
            <span aria-hidden="true" />
          )}
          <button
            type="button"
            aria-label="Close drawer"
            className="fj-modal__close"
            onClick={onClose}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="fj-drawer__body">{children}</div>
        {footer && <div className="fj-drawer__footer">{footer}</div>}
      </div>
    </>,
    document.body
  );
};
