import React from 'react';
import { cn } from '../../utils/cn';

export interface AvatarGroupProps {
  children: React.ReactNode;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({
  children,
  max = 4,
  size = 'md',
  className,
}) => {
  const childrenArray = React.Children.toArray(children);
  const visibleAvatars = (max ? childrenArray.slice(0, max) : childrenArray).map(child =>
    React.isValidElement<{ size?: AvatarGroupProps['size'] }>(child)
      ? React.cloneElement(child, { size: child.props.size ?? size })
      : child
  );
  const excess = max ? childrenArray.length - max : 0;

  const excessDimensions = {
    sm: { width: '32px', height: '32px' },
    md: { width: '44px', height: '44px' },
    lg: { width: '56px', height: '56px' },
  }[size];

  return (
    <div className={cn('fj-avatar-group', className)}>
      {visibleAvatars}
      {excess > 0 && (
        <span
          className="fj-avatar-group__excess"
          style={excessDimensions}
          role="img"
          aria-label={`${excess} more members`}
        >
          +{excess}
        </span>
      )}
    </div>
  );
};
