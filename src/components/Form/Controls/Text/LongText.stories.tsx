/*
Copyright 2026 Element Creations Ltd.
Copyright 2023-2025 New Vector Ltd.
Copyright 2023 The Matrix.org Foundation C.I.C.

SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE files in the repository root for full details.
*/

import React from "react";

import { type Meta, type StoryObj } from "@storybook/react-vite";

import { LongTextInput } from "./";

type Props = { invalid?: boolean } & React.ComponentProps<typeof LongTextInput>;

const meta = {
  title: "Form/Controls/LongText",
  component: LongTextInput,
  tags: ["autodocs", "axe-exclude"],
  parameters: {
    controls: {
      include: [
        "defaultValue",
        "placeholder",
        "disabled",
        "autoFocus",
        "readOnly",
        "dataInvalid",
        "resize",
        "enableLigatures",
      ],
    },
  },
  argTypes: {
    defaultValue: {
      type: "string",
    },
    placeholder: {
      type: "string",
    },
    disabled: {
      type: "boolean",
    },
    autoFocus: {
      type: "boolean",
    },
    readOnly: {
      type: "boolean",
    },
    invalid: {
      type: "boolean",
    },
    resize: {
      options: ["none", "vertical", "horizontal", "both"],
      control: { type: "inline-radio" },
    },
    enableLigatures: {
      type: "boolean",
    },
  },
  render: ({ invalid, ...restArgs }) => (
    <LongTextInput
      data-invalid={invalid || undefined}
      style={{ width: 400 }}
      {...restArgs}
    />
  ),
  args: {
    placeholder: "",
    autoFocus: false,
    disabled: false,
    readOnly: false,
    invalid: false,
    enableLigatures: undefined,
  },
} satisfies Meta<Props>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=793-3545",
    },
  },
};

export const Filled: Story = {
  args: {
    /**
     * Use this text to check ligatures are not displayed in inputs
     * Once visual testing is reinstated
     */
    defaultValue: "-> 1x2x3",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=793-3582",
    },
  },
};

export const WithLigatures: Story = {
  args: {
    /**
     * Use this text to check ligatures are enabled by enableLigatures
     * Once visual testing is reinstated
     */
    defaultValue: "-> 1x2x3",
    enableLigatures: true,
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=793-3582",
    },
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: "Disabled",
    disabled: true,
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=793-3576",
    },
  },
};

export const ReadOnly: Story = {
  args: {
    defaultValue: "Read only",
    readOnly: true,
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=2126-21962",
    },
  },
};

export const Focused: Story = {
  args: {
    autoFocus: true,
  },
};

export const Invalid: Story = {
  args: {
    defaultValue: "Invalid",
    invalid: true,
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=793-3570",
    },
  },
};
