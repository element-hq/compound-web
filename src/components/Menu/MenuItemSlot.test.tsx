/*
Copyright 2026 Element Creations Ltd.

SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE files in the repository root for full details.
*/

import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React, { type FC, useState } from "react";

import { Menu } from "./Menu";
import { MenuItem } from "./MenuItem";
import { MenuItemSlot } from "./MenuItemSlot";

const TestMenu: FC<{
  onClick: () => void;
  onSelect?: (e: Event) => void;
  disabled?: boolean;
}> = ({ onClick, onSelect, disabled }) => {
  const [open, setOpen] = useState(true);
  return (
    <Menu
      title="Test menu"
      open={open}
      onOpenChange={setOpen}
      trigger={<button>Open menu</button>}
    >
      <MenuItem label="First" onSelect={() => {}} />
      <MenuItemSlot onSelect={onSelect} disabled={disabled}>
        <button type="button" onClick={onClick}>
          Slotted
        </button>
      </MenuItemSlot>
      <MenuItem label="Last" onSelect={() => {}} />
    </Menu>
  );
};

describe("MenuItemSlot", () => {
  const slotted = (): HTMLElement =>
    screen.getByRole("menuitem", { name: "Slotted" });
  const first = (): HTMLElement | null =>
    screen.queryByRole("menuitem", { name: "First" });

  it("makes the element a menu item that the arrow keys reach", async () => {
    const user = userEvent.setup();
    render(<TestMenu onClick={() => {}} />);
    first()!.focus();

    await user.keyboard("{ArrowDown}");

    expect(slotted()).toHaveFocus();
  });

  it("clicks the element on Enter, and keeps the menu open if prevented", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<TestMenu onClick={onClick} onSelect={(e) => e.preventDefault()} />);
    slotted().focus();

    await user.keyboard("{Enter}");

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(first()).toBeInTheDocument();
  });

  it("closes the menu on selection by default", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<TestMenu onClick={onClick} />);

    await user.click(slotted());

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(first()).not.toBeInTheDocument();
  });

  it("is skipped by the arrow keys when disabled", async () => {
    const user = userEvent.setup();
    render(<TestMenu onClick={() => {}} disabled />);
    first()!.focus();

    await user.keyboard("{ArrowDown}");

    expect(screen.getByRole("menuitem", { name: "Last" })).toHaveFocus();
  });

  it("renders the element as it is outside a menu", () => {
    render(
      <MenuItemSlot>
        <button type="button">Slotted</button>
      </MenuItemSlot>,
    );

    expect(screen.getByRole("button", { name: "Slotted" })).toBeVisible();
    expect(screen.queryByRole("menuitem")).not.toBeInTheDocument();
  });
});
