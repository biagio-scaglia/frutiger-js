import { fireEvent, render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('falls back to initials when the image fails', () => {
    render(<Avatar src="/broken.png" name="Ann Lee" />);
    fireEvent.error(screen.getByRole('img'));
    expect(screen.getByText('AL')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('tries again when src changes', () => {
    const { rerender } = render(<Avatar src="/broken.png" name="Ann Lee" />);
    fireEvent.error(screen.getByRole('img'));
    rerender(<Avatar src="/ok.png" name="Ann Lee" />);
    expect(screen.getByRole('img')).toHaveAttribute('src', '/ok.png');
  });
});
