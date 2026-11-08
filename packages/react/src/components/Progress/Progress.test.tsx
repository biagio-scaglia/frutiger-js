import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Progress } from './Progress';

describe('Progress', () => {
  it('never produces NaN when max is zero', () => {
    const { container } = render(<Progress value={5} max={0} />);
    expect((container.querySelector('.fj-progress-fill') as HTMLElement).style.width).toBe('5%');
  });

  it('keeps the circular size when a style prop is passed', () => {
    render(<Progress value={10} variant="circular" size={80} style={{ margin: 4 }} />);
    const bar = screen.getByRole('progressbar');
    expect(bar.style.width).toBe('80px');
    expect(bar.style.margin).toBe('4px');
  });

  it('renders the percentage for the linear variant when showLabel is set', () => {
    render(<Progress value={42} showLabel />);
    expect(screen.getByText('42%')).toBeInTheDocument();
  });

  it('applies the success status to the circular indicator', () => {
    const { container } = render(<Progress value={100} variant="circular" status="success" />);
    expect(container.querySelector('.fj-progress-circle__indicator--success')).toBeInTheDocument();
  });

  it('omits the value attributes when indeterminate', () => {
    render(<Progress isIndeterminate />);
    const bar = screen.getByRole('progressbar', { name: 'Loading' });
    expect(bar).not.toHaveAttribute('aria-valuenow');
    expect(bar).toHaveClass('fj-progress-bar--indeterminate');
  });
});
