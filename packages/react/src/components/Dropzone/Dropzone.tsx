import React, { forwardRef, useRef, useState } from 'react';
import { cn } from '../../utils/cn';
import { IconCloud } from '../../icons';

export interface DropzoneProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'onDrop' | 'title'
> {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  icon?: React.ReactNode;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFilesSelected?: (files: FileList) => void;
  /** Dropped files refused because of `accept` or `multiple`. */
  onFilesRejected?: (files: File[]) => void;
}

function matchesAccept(file: File, accept: string): boolean {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();

  return accept
    .split(',')
    .map(token => token.trim().toLowerCase())
    .filter(Boolean)
    .some(token => {
      if (token.startsWith('.')) return name.endsWith(token);
      if (token.endsWith('/*')) return type.startsWith(token.slice(0, -1));
      return type === token;
    });
}

function toFileList(files: File[]): FileList {
  const transfer = new DataTransfer();
  files.forEach(file => transfer.items.add(file));
  return transfer.files;
}

export const Dropzone = forwardRef<HTMLDivElement, DropzoneProps>(
  (
    {
      className,
      title = 'Drop files here or click to browse',
      subtitle = 'Supports PNG, JPG, WebP and audio files up to 50MB',
      icon = <IconCloud size={24} />,
      accept,
      multiple = false,
      disabled = false,
      onFilesSelected,
      onFilesRejected,
      onKeyDown,
      onClick,
      onDragEnter,
      onDragLeave,
      onDragOver,
      ...props
    },
    ref
  ) => {
    const [isDragActive, setIsDragActive] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const dropHandledRef = useRef(false);

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled) setIsDragActive(true);
      onDragEnter?.(e);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragActive(false);
      onDragLeave?.(e);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      onDragOver?.(e);
    };

    // The native picker enforces `accept` and `multiple`; a drop has to do it here.
    const deliverDroppedFiles = (dropped: FileList) => {
      const all = Array.from(dropped);
      const matching = accept ? all.filter(file => matchesAccept(file, accept)) : all;
      const accepted = multiple ? matching : matching.slice(0, 1);

      const rejected = all.filter(file => !accepted.includes(file));
      if (rejected.length > 0) onFilesRejected?.(rejected);

      if (accepted.length > 0) {
        onFilesSelected?.(rejected.length > 0 ? toFileList(accepted) : dropped);
      }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragActive(false);
      if (disabled) return;
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        // Prevent the overlay file input from also firing change for the same drop
        dropHandledRef.current = true;
        deliverDroppedFiles(e.dataTransfer.files);
        window.setTimeout(() => {
          dropHandledRef.current = false;
        }, 0);
      }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (dropHandledRef.current) {
        e.target.value = '';
        return;
      }
      if (e.target.files && e.target.files.length > 0) {
        onFilesSelected?.(e.target.files);
      }
      e.target.value = '';
    };

    const openFilePicker = () => {
      if (disabled) return;
      inputRef.current?.click();
    };

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      openFilePicker();
      onClick?.(e);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (disabled) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openFilePicker();
      }
      onKeyDown?.(e);
    };

    return (
      <div
        ref={ref}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        aria-label={typeof title === 'string' ? title : 'File upload dropzone'}
        className={cn(
          'fj-dropzone',
          isDragActive && 'fj-dropzone--active',
          disabled && 'fj-dropzone--disabled',
          className
        )}
        {...props}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onKeyDown={handleKeyDown}
        onClick={handleClick}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          tabIndex={-1}
          className="fj-dropzone__input"
          onChange={handleInputChange}
          onClick={e => e.stopPropagation()}
          aria-hidden="true"
        />
        {icon && <div className="fj-dropzone__icon-wrapper">{icon}</div>}
        {title && <div className="fj-dropzone__title">{title}</div>}
        {subtitle && <div className="fj-dropzone__subtitle">{subtitle}</div>}
      </div>
    );
  }
);
Dropzone.displayName = 'Dropzone';
