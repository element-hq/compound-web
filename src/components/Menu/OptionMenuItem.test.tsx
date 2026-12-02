/*
 * Copyright 2026 Element Creations Ltd.
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
 * Please see LICENSE files in the repository root for full details.
 */

import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { OptionMenuItem } from "./OptionMenuItem.tsx";
import userEvent from "@testing-library/user-event";
import React from "react";

describe("OptionMenuItem", () => {
  it("renders", () => {
    const { asFragment } = render(
      <OptionMenuItem
        label="Always show"
        checked={false}
        onSelect={() => {}}
      />,
    );
    expect(asFragment()).toMatchSnapshot();
  });

  it("selects", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <OptionMenuItem
        label="Always show"
        checked={false}
        onSelect={onSelect}
      />,
    );
    await user.click(screen.getByRole("menuitemradio"));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});
