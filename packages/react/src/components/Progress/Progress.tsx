import React from 'react';
import { cn } from '../../utils/cn';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number; // 0 to max; may be omitted when isIndeterminate is set
  max?: number;
  variant?: 'linear' | 'circular';
  status?: 'default' | 'success';
  size?: number; // For circular progress (px)
  strokeWidth?: number; // For circular progress
  showLabel?: boolean;
  label?: string;
  /** Animated state for work of unknown duration; `value` and `showLabel` are ignored. */
  isIndeterminate?: boolean;
}

export const Progress: React.FC<ProgressProps> = ({
  value = 0,
  max = 100,
  variant = 'linear',
  status = 'default',
  size = 64,
  strokeWidth = 6,
  showLabel = false,
  label,
  isIndeterminate = false,
  className,
  style,
  ...props
}) => {
  const safeMax = max > 0 ? max : 100;
  const clampedValue = Math.min(Math.max(0, Number.isFinite(value) ? value : 0), safeMax);
  const percentage = (clampedValue / safeMax) * 100;
  const roundedPercentage = Math.round(percentage);
  const progressLabel =
    ((props as Record<string, unknown>)['aria-label'] as string) ||
    (typeof label === 'string'
      ? label
      : isIndeterminate
        ? 'Loading'
        : `Progress: ${roundedPercentage}%`);

  const a11yProps = {
    role: 'progressbar',
    'aria-valuenow': isIndeterminate ? undefined : clampedValue,
    'aria-valuemin': isIndeterminate ? undefined : 0,
    'aria-valuemax': isIndeterminate ? undefined : safeMax,
    'aria-label': progressLabel,
  };
  const isSuccess = status === 'success';
  const labelText = showLabel && !isIndeterminate ? `${roundedPercentage}%` : null;

  if (variant === 'circular') {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const visibleFraction = isIndeterminate ? 0.25 : percentage / 100;

    return (
      <div
        {...a11yProps}
        className={cn(
          'fj-progress-circle',
          isIndeterminate && 'fj-progress-circle--indeterminate',
          className
        )}
        style={{ width: size, height: size, ...style }}
        {...props}
      >
        <svg width={size} height={size} aria-hidden="true">
          <circle
            className="fj-progress-circle__track"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            fill="none"
          />
          <circle
            className={cn(
              'fj-progress-circle__indicator',
              isSuccess && 'fj-progress-circle__indicator--success'
            )}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - visibleFraction)}
          />
        </svg>
        {labelText && <span className="fj-progress-circle__label">{labelText}</span>}
      </div>
    );
  }

  return (
    <div
      {...a11yProps}
      className={cn(
        'fj-progress-bar',
        isIndeterminate && 'fj-progress-bar--indeterminate',
        className
      )}
      style={style}
      {...props}
    >
      <div
        className={cn('fj-progress-fill', isSuccess && 'fj-progress-fill--success')}
        style={isIndeterminate ? undefined : { width: `${percentage}%` }}
      />
      {labelText && <span className="fj-progress-bar__label">{labelText}</span>}
    </div>
  );
};

Progress.displayName = 'Progress';
