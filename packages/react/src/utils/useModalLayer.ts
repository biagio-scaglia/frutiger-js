import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'summary',
  'audio[controls]',
  'video[controls]',
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]',
].join(',');

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    el => el.tabIndex >= 0 && el.getAttribute('aria-hidden') !== 'true'
  );
}

/** Open modal layers, innermost last: only that one reacts to the keyboard. */
const layers: HTMLElement[] = [];

let scrollLocks = 0;
let bodyOverflowBeforeLock = '';

function lockBodyScroll() {
  if (scrollLocks === 0) {
    bodyOverflowBeforeLock = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  scrollLocks += 1;
}

function unlockBodyScroll() {
  scrollLocks -= 1;
  if (scrollLocks === 0) {
    document.body.style.overflow = bodyOverflowBeforeLock;
  }
}

/**
 * Modal behaviour for dialogs while `active`: traps Tab inside `containerRef`, moves focus in and
 * restores it on close, locks body scroll and calls `onEscape`. With nested dialogs only the
 * innermost one handles Tab and Escape.
 */
export function useModalLayer(
  containerRef: RefObject<HTMLElement | null>,
  active: boolean,
  onEscape?: () => void
): void {
  const onEscapeRef = useRef(onEscape);

  useEffect(() => {
    onEscapeRef.current = onEscape;
  });

  useEffect(() => {
    if (!active) return;

    const container = containerRef.current;
    if (!container) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    if (!container.hasAttribute('tabindex')) {
      container.setAttribute('tabindex', '-1');
    }
    (getFocusableElements(container)[0] ?? container).focus({ preventScroll: true });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (layers[layers.length - 1] !== container) return;

      if (e.key === 'Escape') {
        onEscapeRef.current?.();
        return;
      }
      if (e.key !== 'Tab') return;

      const elements = getFocusableElements(container);
      if (elements.length === 0) {
        e.preventDefault();
        container.focus({ preventScroll: true });
        return;
      }

      const first = elements[0];
      const last = elements[elements.length - 1];
      const current = document.activeElement as HTMLElement | null;
      // The container itself is focusable (tabindex -1) but is not one of the Tab stops.
      const isOutside = current === container || !container.contains(current);

      if (e.shiftKey) {
        if (current === first || isOutside) {
          e.preventDefault();
          last.focus({ preventScroll: true });
        }
      } else if (current === last || isOutside) {
        e.preventDefault();
        first.focus({ preventScroll: true });
      }
    };

    layers.push(container);
    lockBodyScroll();
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      layers.splice(layers.indexOf(container), 1);
      unlockBodyScroll();
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [active, containerRef]);
}
