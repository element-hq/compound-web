/*
 * Copyright 2026 Element Creations Ltd.
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
 * Please see LICENSE files in the repository root for full details.
 */

import React, { useState } from "react";
import {
  GridIcon,
  SmartTilesIcon,
  SpotlightViewIcon,
} from "@vector-im/compound-design-tokens/assets/web/icons";
import { OptionMenuItem as OptionMenuItemComponent } from "./OptionMenuItem.tsx";
import { type Meta, type StoryObj } from "@storybook/react-vite";
import { Menu } from "./Menu.tsx";

type Props = Omit<
  React.ComponentProps<typeof OptionMenuItemComponent>,
  "label" | "checked" | "onSelect" | "name"
>;

const Template: React.FC<Props> = (props: Props) => {
  const [selected, setSelected] = useState<"grid" | "spotlight">("grid");
  return (
    // This needs to be wrapped in a proper menu for Radix to apply the correct keyboard navigation
    <Menu
      title="Adjust view"
      open={true}
      onOpenChange={() => {}}
      trigger={<span />}
    >
      <OptionMenuItemComponent
        {...props}
        label="Grid"
        Icon={GridIcon}
        checked={selected === "grid"}
        onSelect={(e) => {
          e.preventDefault();
          setSelected("grid");
        }}
      />
      <OptionMenuItemComponent
        {...props}
        label="Spotlight"
        Icon={SpotlightViewIcon}
        checked={selected === "spotlight"}
        onSelect={(e) => {
          e.preventDefault();
          setSelected("spotlight");
        }}
      />
      <OptionMenuItemComponent
        {...props}
        label="Fancy schmancy view with a long name"
        Icon={SmartTilesIcon}
        checked={false}
        disabled
        onSelect={() => {}}
      />
    </Menu>
  );
};

const meta = {
  title: "Menu/OptionMenuItem",
  component: Template,
  tags: ["autodocs", "axe-exclude"],
  argTypes: {},
  args: {},
} satisfies Meta<typeof Template>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: {} };
