import React, { forwardRef, useEffect, useId, useImperativeHandle, useRef } from 'react';
import { cn } from '../../utils/cn';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
  /** Shows the mixed state, e.g. for a "select all" box with a partial selection. */
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, id, label, disabled, indeterminate = false, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const inputRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    useEffect(() => {
      if (inputRef.current) inputRef.current.indeterminate = indeterminate;
    }, [indeterminate, props.checked]);

    return (
      <label htmlFor={inputId} className="fj-checkbox-label">
        <input
          ref={inputRef}
          type="checkbox"
          id={inputId}
          disabled={disabled}
          aria-label={
            ((props as Record<string, unknown>)['aria-label'] as string) ||
            (label ? undefined : 'Checkbox')
          }
          className={cn('fj-checkbox', className)}
          {...props}
        />
        {label && <span>{label}</span>}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
