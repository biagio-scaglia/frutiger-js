import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { Tooltip } from './Tooltip';

describe('Tooltip', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  const show = (trigger: HTMLElement) => {
    fireEvent.mouseEnter(trigger.parentElement as HTMLElement);
    act(() => {
      vi.advanceTimersByTime(200);
    });
  };

  it('can be dismissed with Escape', () => {
    render(
      <Tooltip content="Hint">
        <button>Target</button>
      </Tooltip>
    );
    show(screen.getByText('Target'));
    expect(screen.getByRole('tooltip')).toHaveClass('fj-tooltip--visible');

    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(screen.getByRole('tooltip', { hidden: true })).not.toHaveClass('fj-tooltip--visible');
  });

  it('keeps an existing aria-describedby on the trigger', () => {
    render(
      <Tooltip content="Hint">
        <button aria-describedby="other">Target</button>
      </Tooltip>
    );
    const trigger = screen.getByText('Target');
    show(trigger);

    const tooltipId = screen.getByRole('tooltip').id;
    expect(trigger).toHaveAttribute('aria-describedby', `other ${tooltipId}`);
  });
});
