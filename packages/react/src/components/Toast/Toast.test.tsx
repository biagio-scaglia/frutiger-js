import React from 'react';
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { act, render, screen, fireEvent } from '@testing-library/react';
import { Toast } from './Toast';
import { ToastProvider, useToast } from './ToastProvider';

const ToastTestConsumer = () => {
  const { toast } = useToast();
  return (
    <button
      onClick={() =>
        toast({
          title: 'Download Complete',
          description: 'wallpaper_aero_1080p.png has been saved.',
          variant: 'success',
        })
      }
    >
      Trigger Toast
    </button>
  );
};

describe('Toast & ToastProvider Suite', () => {
  it('renders standalone toast with title, description, and status role', () => {
    const handleClose = vi.fn();
    render(
      <Toast
        id="t-1"
        title="Network Connected"
        description="Speed: 100 Mbps"
        variant="info"
        onClose={handleClose}
      />
    );

    expect(screen.getByText('Network Connected')).toBeInTheDocument();
    expect(screen.getByText('Speed: 100 Mbps')).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeInTheDocument();

    const closeBtn = screen.getByRole('button', { name: 'Close notification' });
    fireEvent.click(closeBtn);
    expect(handleClose).toHaveBeenCalledWith('t-1');
  });

  it('renders alert role for danger variant', () => {
    render(<Toast id="t-err" title="Disk Error" variant="danger" />);

    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('spawns toast via ToastProvider context', () => {
    render(
      <ToastProvider>
        <ToastTestConsumer />
      </ToastProvider>
    );

    fireEvent.click(screen.getByText('Trigger Toast'));
    expect(screen.getByText('Download Complete')).toBeInTheDocument();
    expect(screen.getByText('wallpaper_aero_1080p.png has been saved.')).toBeInTheDocument();
  });
});

describe('ToastProvider timers', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  const advance = (ms: number) => {
    act(() => {
      vi.advanceTimersByTime(ms);
    });
  };

  const Trigger = () => {
    const { toast } = useToast();
    return <button onClick={() => toast({ title: 'Saved', duration: 1000 })}>Go</button>;
  };

  it('pauses auto-dismiss while hovered and resumes with the remaining time', () => {
    const { container } = render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText('Go'));
    advance(500);

    const stack = container.querySelector('.fj-toast-container') as HTMLElement;
    fireEvent.mouseEnter(stack);
    advance(5000);
    expect(screen.getByText('Saved')).toBeInTheDocument();

    fireEvent.mouseLeave(stack);
    advance(499);
    expect(screen.getByText('Saved')).toBeInTheDocument();
    advance(2);
    expect(screen.queryByText('Saved')).not.toBeInTheDocument();
  });

  it('does not re-render useToast consumers when the stack changes', () => {
    let renders = 0;
    const Counting = () => {
      renders += 1;
      return <Trigger />;
    };
    const MemoConsumer = React.memo(Counting);
    const Inner = () => {
      useToast();
      renders += 1;
      return null;
    };
    const MemoInner = React.memo(Inner);

    render(
      <ToastProvider>
        <MemoConsumer />
        <MemoInner />
      </ToastProvider>
    );
    const before = renders;
    fireEvent.click(screen.getByText('Go'));
    expect(renders).toBe(before);
  });

  it('keeps a persistent live region mounted before any toast appears', () => {
    const { container } = render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>
    );
    expect(container.querySelector('.fj-toast-container')).toHaveAttribute('aria-live', 'polite');
  });
});
