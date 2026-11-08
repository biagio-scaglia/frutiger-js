import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { Dropzone } from './Dropzone';

describe('Dropzone', () => {
  it('renders upload title and subtitle', () => {
    render(<Dropzone title="Upload Wallpaper" subtitle="PNG only" />);
    expect(screen.getByText('Upload Wallpaper')).toBeInTheDocument();
    expect(screen.getByText('PNG only')).toBeInTheDocument();
  });
});

describe('Dropzone drop filtering', () => {
  const png = new File(['a'], 'a.png', { type: 'image/png' });
  const jpg = new File(['b'], 'b.jpg', { type: 'image/jpeg' });
  const txt = new File(['c'], 'c.txt', { type: 'text/plain' });

  beforeEach(() => {
    vi.stubGlobal(
      'DataTransfer',
      class {
        files: File[] = [];
        items = { add: (file: File) => this.files.push(file) };
      }
    );
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const drop = (files: File[]) =>
    fireEvent.drop(screen.getByRole('button'), { dataTransfer: { files } });

  it('keeps only one file when multiple is false', () => {
    const selected = vi.fn();
    const rejected = vi.fn();
    render(<Dropzone onFilesSelected={selected} onFilesRejected={rejected} />);
    drop([png, jpg]);
    expect(Array.from(selected.mock.calls[0][0])).toEqual([png]);
    expect(rejected).toHaveBeenCalledWith([jpg]);
  });

  it('applies accept tokens to dropped files', () => {
    const selected = vi.fn();
    const rejected = vi.fn();
    render(
      <Dropzone
        multiple
        accept="image/*,.txt"
        onFilesSelected={selected}
        onFilesRejected={rejected}
      />
    );
    drop([png, txt]);
    expect(Array.from(selected.mock.calls[0][0])).toEqual([png, txt]);
    expect(rejected).not.toHaveBeenCalled();
  });

  it('does not call onFilesSelected when every file is refused', () => {
    const selected = vi.fn();
    const rejected = vi.fn();
    render(<Dropzone accept=".png" onFilesSelected={selected} onFilesRejected={rejected} />);
    drop([txt]);
    expect(selected).not.toHaveBeenCalled();
    expect(rejected).toHaveBeenCalledWith([txt]);
  });

  it('keeps caller click and drag handlers', () => {
    const onClick = vi.fn();
    const onDragEnter = vi.fn();
    render(<Dropzone onClick={onClick} onDragEnter={onDragEnter} />);
    fireEvent.click(screen.getByRole('button'));
    fireEvent.dragEnter(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onDragEnter).toHaveBeenCalledTimes(1);
  });
});
