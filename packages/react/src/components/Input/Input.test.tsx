import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { Input } from './Input';
import { Select } from '../Select';
import { Textarea } from '../Textarea';

describe('Input', () => {
  it('renders input with label', () => {
    render(<Input label="Email address" placeholder="you@domain.com" />);
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
  });

  it('updates value on typing', async () => {
    render(<Input label="Username" />);
    const input = screen.getByLabelText(/username/i);
    await userEvent.type(input, 'frutiger_user');
    expect(input).toHaveValue('frutiger_user');
  });

  it('displays error message and sets aria-invalid', () => {
    render(<Input label="Password" error="Password is required" />);
    const input = screen.getByLabelText(/password/i);
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Password is required');
  });

  it('is disabled when disabled prop is set', () => {
    render(<Input label="Disabled input" disabled />);
    const input = screen.getByLabelText(/disabled input/i);
    expect(input).toBeDisabled();
  });
});

describe('Field descriptions', () => {
  it('points aria-describedby at the success message, not a hidden helper', () => {
    render(<Input id="mail" label="Mail" helperText="Hint" success="Looks good" />);
    expect(screen.getByLabelText('Mail')).toHaveAttribute('aria-describedby', 'mail-success');
    expect(document.getElementById('mail-success')).toHaveTextContent('Looks good');
  });

  it('merges a caller aria-describedby with the internal message', () => {
    render(<Input id="a" label="A" helperText="Hint" aria-describedby="external" />);
    expect(screen.getByLabelText('A')).toHaveAttribute('aria-describedby', 'external a-helper');
  });

  it('merges aria-describedby on Select and Textarea too', () => {
    render(
      <>
        <Select id="s" label="S" error="Bad" aria-describedby="x" />
        <Textarea id="t" label="T" helperText="Hint" aria-describedby="y" />
      </>
    );
    expect(screen.getByLabelText('S')).toHaveAttribute('aria-describedby', 'x s-error');
    expect(screen.getByLabelText('T')).toHaveAttribute('aria-describedby', 'y t-helper');
  });
});
