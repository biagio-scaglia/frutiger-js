import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { Switch } from './Switch';

describe('Switch', () => {
  it('toggles when its visible label is clicked', async () => {
    const onChange = vi.fn();
    render(<Switch label="Wi-Fi" onChange={onChange} />);
    await userEvent.click(screen.getByText('Wi-Fi'));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  });

  it('takes its accessible name from a non-string label', () => {
    render(<Switch label={<b>Bluetooth</b>} />);
    expect(screen.getByRole('switch', { name: 'Bluetooth' })).toBeInTheDocument();
  });

  it('activates once from the keyboard and still fires onClick and onKeyDown', async () => {
    const onChange = vi.fn();
    const onClick = vi.fn();
    const onKeyDown = vi.fn();
    render(<Switch label="Sync" onChange={onChange} onClick={onClick} onKeyDown={onKeyDown} />);

    screen.getByRole('switch').focus();
    await userEvent.keyboard(' ');

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onKeyDown).toHaveBeenCalledTimes(1);
  });

  it('does nothing while disabled', async () => {
    const onChange = vi.fn();
    render(<Switch label="Off" disabled onChange={onChange} />);
    await userEvent.click(screen.getByText('Off'));
    expect(onChange).not.toHaveBeenCalled();
  });
});
