import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Dropdown, DropdownItem, DropdownSelect } from './Dropdown';
import { Modal } from '../Modal';

describe('Dropdown Suite', () => {
  it('renders trigger and toggles menu visibility', () => {
    render(
      <Dropdown trigger={<button>Open Menu</button>}>
        <DropdownItem>Profile</DropdownItem>
        <DropdownItem>Settings</DropdownItem>
      </Dropdown>
    );

    expect(screen.getByRole('button', { name: 'Open Menu' })).toBeInTheDocument();
    expect(screen.queryByText('Profile')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Open Menu' }));
    expect(screen.getByText('Profile')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  it('handles item clicks and invokes callbacks', () => {
    const handleClick = vi.fn();
    render(
      <Dropdown isOpen trigger={<button>Menu</button>}>
        <DropdownItem onClick={handleClick}>Action Item</DropdownItem>
      </Dropdown>
    );

    fireEvent.click(screen.getByText('Action Item'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders DropdownSelect and changes value', () => {
    const handleChange = vi.fn();
    const options = [
      { value: 'opt1', label: 'Option 1' },
      { value: 'opt2', label: 'Option 2' },
    ];

    render(<DropdownSelect options={options} value="opt1" onChange={handleChange} />);

    expect(screen.getByText('Option 1')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Option 1'));
    expect(screen.getByText('Option 2')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Option 2'));
    expect(handleChange).toHaveBeenCalledWith('opt2');
  });
});

describe('Dropdown keyboard and selection', () => {
  const menu = (props = {}) => (
    <Dropdown trigger={<button>Menu</button>} {...props}>
      <DropdownItem>One</DropdownItem>
      <DropdownItem isDisabled>Skipped</DropdownItem>
      <DropdownItem>Two</DropdownItem>
      <DropdownItem>Three</DropdownItem>
    </Dropdown>
  );
  const item = (name: string) => screen.getByRole('menuitem', { name });

  it('closes after a choice and returns focus to the trigger', () => {
    render(menu());
    fireEvent.click(screen.getByText('Menu'));
    fireEvent.click(item('One'));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(screen.getByText('Menu')).toHaveFocus();
  });

  it('stays open with closeOnSelect={false}', () => {
    render(menu({ closeOnSelect: false }));
    fireEvent.click(screen.getByText('Menu'));
    fireEvent.click(item('One'));
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('does not close when a disabled item is clicked', () => {
    render(menu());
    fireEvent.click(screen.getByText('Menu'));
    fireEvent.click(item('Skipped'));
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('opens from the trigger with arrow keys and focuses the matching edge', () => {
    render(menu());
    fireEvent.keyDown(screen.getByText('Menu'), { key: 'ArrowUp' });
    expect(item('Three')).toHaveFocus();
  });

  it('moves through enabled items with arrows, Home and End', () => {
    render(menu());
    fireEvent.keyDown(screen.getByText('Menu'), { key: 'ArrowDown' });
    expect(item('One')).toHaveFocus();

    fireEvent.keyDown(item('One'), { key: 'ArrowDown' });
    expect(item('Two')).toHaveFocus();

    fireEvent.keyDown(item('Two'), { key: 'End' });
    expect(item('Three')).toHaveFocus();

    fireEvent.keyDown(item('Three'), { key: 'ArrowDown' });
    expect(item('One')).toHaveFocus();

    fireEvent.keyDown(item('One'), { key: 'ArrowUp' });
    expect(item('Three')).toHaveFocus();

    fireEvent.keyDown(item('Three'), { key: 'Home' });
    expect(item('One')).toHaveFocus();
  });

  it('closes when focus tabs out of the menu', () => {
    render(menu());
    fireEvent.keyDown(screen.getByText('Menu'), { key: 'ArrowDown' });
    fireEvent.keyDown(item('One'), { key: 'Tab' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('closes only the menu when Escape is pressed inside a Modal', () => {
    const handleClose = vi.fn();
    render(
      <Modal isOpen onClose={handleClose} title="Host">
        {menu()}
      </Modal>
    );
    fireEvent.keyDown(screen.getByText('Menu'), { key: 'ArrowDown' });
    fireEvent.keyDown(item('One'), { key: 'Escape' });

    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(handleClose).not.toHaveBeenCalled();
  });

  it('exposes DropdownSelect options as checked radios with descriptions', () => {
    render(
      <DropdownSelect
        value="a"
        onChange={() => {}}
        options={[{ value: 'a', label: 'Alpha', description: 'First letter' }]}
      />
    );
    fireEvent.click(screen.getByText('Alpha'));
    expect(screen.getByRole('menuitemradio')).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText('First letter')).toBeInTheDocument();
  });
});
