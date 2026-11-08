import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { GalleryGrid, GalleryItem } from './Gallery';

describe('Gallery', () => {
  it('renders gallery item and fires onSelect', () => {
    const handleSelect = vi.fn();
    render(
      <GalleryGrid>
        <GalleryItem
          title="Vista Aurora Borealis"
          description="Iconic 2006 digital art"
          category="Wallpaper"
          onSelect={handleSelect}
        />
      </GalleryGrid>
    );
    expect(screen.getByText('Vista Aurora Borealis')).toBeInTheDocument();
    expect(screen.getByText('Wallpaper')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('article'));
    expect(handleSelect).toHaveBeenCalled();
  });
});

describe('Gallery interaction', () => {
  it('ignores Enter pressed on interactive footer content', () => {
    const onSelect = vi.fn();
    render(<GalleryItem title="Pic" onSelect={onSelect} footer={<button>Share</button>} />);
    fireEvent.keyDown(screen.getByText('Share'), { key: 'Enter' });
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('is only a Tab stop when it can be activated', () => {
    const { rerender } = render(<GalleryItem title="Pic" />);
    expect(screen.getByRole('article')).not.toHaveAttribute('tabindex');
    rerender(<GalleryItem title="Pic" onSelect={() => {}} />);
    expect(screen.getByRole('article')).toHaveAttribute('tabindex', '0');
  });

  it('applies minWidth without requiring cols', () => {
    render(<GalleryGrid data-testid="grid" minWidth="200px" />);
    expect(screen.getByTestId('grid').style.gridTemplateColumns).toContain('200px');
  });
});
