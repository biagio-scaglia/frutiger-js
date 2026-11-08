import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AvatarGroup } from './AvatarGroup';
import { Avatar } from '../Avatar';

describe('AvatarGroup Suite', () => {
  it('renders avatars and calculates excess badge', () => {
    render(
      <AvatarGroup max={2}>
        <Avatar name="Alice" />
        <Avatar name="Bob" />
        <Avatar name="Charlie" />
        <Avatar name="David" />
      </AvatarGroup>
    );

    expect(screen.getByText('+2')).toBeInTheDocument();
  });
});

describe('AvatarGroup sizing', () => {
  it('passes its size to avatars unless they set their own', () => {
    const { container } = render(
      <AvatarGroup size="lg">
        <Avatar name="Ann Lee" />
        <Avatar name="Bo Ray" size="sm" />
      </AvatarGroup>
    );
    const avatars = container.querySelectorAll('.fj-avatar');
    expect(avatars[0]).toHaveClass('fj-avatar--lg');
    expect(avatars[1]).toHaveClass('fj-avatar--sm');
  });
});
