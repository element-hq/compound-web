/*
Copyright 2026 Element Creations Ltd.
Copyright 2023-2025 New Vector Ltd.
Copyright 2023 The Matrix.org Foundation C.I.C.

SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE files in the repository root for full details.
*/

import React, {
  forwardRef,
  type ComponentProps,
  type ComponentRef,
} from "react";
import { Control } from "@radix-ui/react-form";

import styles from "./Text.module.css";
import classNames from "classnames";

type LongTextProps = {
  /**
   * The CSS class name.
   */
  className?: string;

  /**
   * Direction in which the user may resize the text area.
   * @default "vertical"
   */
  resize?: "none" | "vertical" | "horizontal" | "both";

  /**
   * Enable contextual alternate ligatures on input text
   * For example on an in-place editing field
   * https://github.com/rsms/inter/issues/222
   * https://github.com/rsms/inter/blob/master/src/features/calt.fea
   */
  enableLigatures?: boolean;
} & ComponentProps<"textarea">;

/**
 * A styled multi-line text area input, for standalone use.
 */
export const LongTextInput = forwardRef<HTMLTextAreaElement, LongTextProps>(
  function LongTextInput(
    { className, resize = "vertical", enableLigatures, ...props },
    ref,
  ) {
    const classes = classNames(styles.control, className, {
      [styles["enable-ligatures"]]: enableLigatures,
    });
    return (
      <textarea ref={ref} {...props} className={classes} data-resize={resize} />
    );
  },
);

/**
 * A styled multi-line text area input wrapped in a `Control` component, for use
 * in Radix forms.
 */
export const LongTextControl = forwardRef<
  ComponentRef<typeof LongTextInput>,
  ComponentProps<typeof LongTextInput>
>(function LongTextControl(props, ref) {
  return (
    <Control asChild>
      <LongTextInput ref={ref} {...props} />
    </Control>
  );
});
