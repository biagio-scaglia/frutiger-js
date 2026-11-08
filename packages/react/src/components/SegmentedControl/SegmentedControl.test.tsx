import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SegmentedControl } from './SegmentedControl';

describe('SegmentedControl Suite', () => {
  it('renders options with radiogroup semantics and triggers onChange', () => {
    const handleChange = vi.fn();
    render(
      <SegmentedControl
        value="list"
        onChange={handleChange}
        options={[
          { value: 'grid', label: 'Grid View' },
          { value: 'list', label: 'List View' },
          { value: 'compact', label: 'Compact' },
        ]}
      />
    );

    const radiogroup = screen.getByRole('radiogroup');
    expect(radiogroup).toBeInTheDocument();

    const listBtn = screen.getByRole('radio', { name: 'List View' });
    expect(listBtn).toHaveAttribute('aria-checked', 'true');

    const gridBtn = screen.getByRole('radio', { name: 'Grid View' });
    fireEvent.click(gridBtn);
    expect(handleChange).toHaveBeenCalledWith('grid');
  });

  it('renders fullWidth and size classes correctly', () => {
    const { container } = render(
      <SegmentedControl
        value="a"
        onChange={() => {}}
        fullWidth
        size="sm"
        options={[
          { value: 'a', label: 'Option A' },
          { value: 'b', label: 'Option B' },
        ]}
      />
    );

    const radiogroup = container.querySelector('.fj-segmented-control');
    expect(radiogroup).toHaveClass('fj-segmented-control--full-width');
    expect(radiogroup).toHaveClass('fj-segmented-control--sm');
  });
});

describe('SegmentedControl keyboard focus', () => {
  const options = [
    { value: 'a', label: 'A' },
    { value: 'b', label: 'B', disabled: true },
    { value: 'c', label: 'C' },
  ];

  const Controlled = () => {
    const [value, setValue] = React.useState('a');
    return <SegmentedControl value={value} onChange={setValue} options={options} />;
  };

  it('moves focus with the selection and skips disabled options', () => {
    render(<Controlled />);
    const first = screen.getByRole('radio', { name: 'A' });
    first.focus();
    fireEvent.keyDown(first, { key: 'ArrowRight' });

    const third = screen.getByRole('radio', { name: 'C' });
    expect(third).toHaveFocus();
    expect(third).toHaveAttribute('aria-checked', 'true');
  });

  it('keeps the group reachable when no option is selected', () => {
    render(<SegmentedControl value="none" onChange={() => {}} options={options} />);
    expect(screen.getByRole('radio', { name: 'A' })).toHaveAttribute('tabindex', '0');
  });

  it('goes to the last option on ArrowLeft when nothing is selected', () => {
    const handleChange = vi.fn();
    render(<SegmentedControl value="none" onChange={handleChange} options={options} />);
    fireEvent.keyDown(screen.getByRole('radiogroup'), { key: 'ArrowLeft' });
    expect(handleChange).toHaveBeenCalledWith('c');
  });
});
