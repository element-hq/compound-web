/*
 * Copyright 2026 Element Creations Ltd.
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
 * Please see LICENSE files in the repository root for full details.
 */

import React, { type ComponentProps, type FC } from "react";
import { CheckIcon } from "@vector-im/compound-design-tokens/assets/web/icons";
import { MenuItem } from "./MenuItem";
import styles from "./OptionMenuItem.module.css";

type Props = Pick<
  ComponentProps<typeof MenuItem>,
  "className" | "label" | "onSelect" | "disabled" | "Icon"
> & {
  /**
   * Whether the option is checked.
   */
  checked: boolean;
};

/**
 * A menu item which behaves as a selectable option. Equivalent to
 * `RadioMenuItem`, but supports an icon.
 * Must be used within a compound Menu or other `menu` or `menubar` aria role subtree.
 */
export const OptionMenuItem: FC<Props> = ({ checked, ...props }) => {
  // <label> elements are not allowed to have a role like menuitemradio, so
  // we must instead use a plain <div> for the menu item and use aria-checked
  // etc. to communicate its state.
  return (
    <MenuItem as="div" role="menuitemradio" aria-checked={checked} {...props}>
      {checked && (
        <CheckIcon
          aria-hidden
          className={styles.check}
          width={24}
          height={24}
        />
      )}
    </MenuItem>
  );
};
