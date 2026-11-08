import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Slider } from './Slider';

describe('Slider', () => {
  it('renders correctly with label and initial value', () => {
    render(<Slider label="Volume Level" defaultValue={75} />);
    expect(screen.getByText('Volume Level')).toBeInTheDocument();
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('triggers onChange when adjusted', () => {
    const handleChange = vi.fn();
    render(<Slider label="Brightness" defaultValue={50} onChange={handleChange} />);
    const input = screen.getByRole('slider');
    fireEvent.change(input, { target: { value: '80' } });
    expect(handleChange).toHaveBeenCalled();
  });
});

describe('Slider value reporting', () => {
  it('shows the clamped value the thumb is actually at', () => {
    render(<Slider min={100} max={200} valueFormat={v => `${v} u`} />);
    expect(screen.getByText('100 u')).toBeInTheDocument();
  });

  it('announces the formatted value', () => {
    render(<Slider aria-label="Volume" defaultValue={30} />);
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuetext', '30%');
  });
});
