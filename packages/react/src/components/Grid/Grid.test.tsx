import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Grid } from './Grid';

describe('Grid', () => {
  it('caps minChildWidth at the container width to avoid overflow', () => {
    render(<Grid data-testid="grid" minChildWidth="400px" />);
    expect(screen.getByTestId('grid').style.gridTemplateColumns).toContain('min(100%, 400px)');
  });
});
