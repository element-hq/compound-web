/*
Copyright 2026 Element Creations Ltd.

SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE files in the repository root for full details.
*/

import React, {
  type FC,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
  useCallback,
  useMemo,
  useRef,
} from "react";
import { Root, Anchor, Portal, Content, Item } from "@radix-ui/react-menu";
import { FloatingMenu } from "./FloatingMenu";
import {
  MenuContext,
  type MenuData,
  type MenuItemWrapperProps,
} from "./MenuContext";
import { usePortalRoot } from "../PortalRoot/PortalRoot";

export interface AnchoredMenuProps {
  /**
   * The menu's accessible name. It is not displayed.
   */
  title: string;
  /**
   * Whether the menu is open.
   */
  open: boolean;
  /**
   * Event handler called when the open state of the menu changes.
   */
  onOpenChange: (open: boolean) => void;
  /**
   * Returns the rectangle, in viewport coordinates, that the menu is
   * positioned against. Called every time the menu's position is updated (on
   * open, scroll and resize).
   */
  anchor: () => DOMRect;
  /**
   * The element that opens and closes the menu. Pointer and focus events on
   * it are not treated as outside the menu, so that clicking it while the
   * menu is open leaves the closing to its own click handler, rather than the
   * menu closing on pointer down and the click then opening it again.
   */
  triggerRef?: RefObject<HTMLElement | null>;
  /**
   * The id of the menu element, for use with aria-controls.
   */
  id?: string;
  /**
   * The menu contents (typically MenuItem elements).
   */
  children: ReactNode;
}

const AnchoredMenuItemWrapper: FC<MenuItemWrapperProps> = ({
  onSelect,
  disabled,
  children,
}) => (
  <Item onSelect={onSelect ?? undefined} disabled={disabled} asChild>
    {children}
  </Item>
);

/**
 * A menu that is opened by setting `open`, and positioned against any element
 * or rectangle rather than a trigger. It looks like a submenu but only opens and
 * closes on mouse click rather than in response to hover or other mouse movement
 * as a regular submenu would. It's purpose is for things that live inside menus
 * but open popups that would look out-of-place and awkward when positioned over
 * the menu.
 *
 * It is placed to the right of the anchor, level with its top.
 *
 * The caller is responsible for the element that opens the menu, including
 * its aria-haspopup, aria-expanded and aria-controls attributes.
 */
// This is an internal component for now. Consumers should use it via
// Dropdown's "menu" variant.
export const AnchoredMenu: FC<AnchoredMenuProps> = ({
  title,
  open,
  onOpenChange,
  anchor,
  triggerRef,
  id,
  children: childrenProp,
}) => {
  const portalRoot = usePortalRoot();
  const contentRef = useRef<HTMLDivElement | null>(null);

  const virtualRef = useMemo(
    () => ({
      current: { getBoundingClientRect: anchor },
    }),
    [anchor],
  );

  const onInteractOutside = useCallback(
    (e: Event) => {
      // fairly awful hack: we need to prevent the click from proagating if it's
      // in the trigger because otherwise the click outside closes the menu, then
      // the click falls to the trigger and opens the menu again.
      if (triggerRef?.current?.contains(e.target as Node)) e.preventDefault();
    },
    [triggerRef],
  );

  // Radix menus focus items as the pointer moves over them, which should not
  // close this menu. The menu still closes on Escape, on selection
  // and when the pointer goes down outside it (and the parent menu's content
  // traps Tab, so focus can't leave by keyboard).
  const onFocusOutside = useCallback((e: Event) => e.preventDefault(), []);

  // Close with the arrow key pointing back towards the parent menu, as for a
  // submenu. Focus then goes back to the element that opened the menu.
  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
      if (e.key === (rtl ? "ArrowRight" : "ArrowLeft")) {
        e.preventDefault();
        e.stopPropagation();
        onOpenChange(false);
      }
    },
    [onOpenChange],
  );

  const context: MenuData = useMemo(
    () => ({
      MenuItemWrapper: AnchoredMenuItemWrapper,
      // Only Dropdown's menu items go in this menu, never submenus
      SubMenuWrapper: null,
      onOpenChange,
      contentRef,
    }),
    [onOpenChange],
  );

  return (
    // Not modal: this menu is opened from inside another menu, which has
    // already made the rest of the page inert. Were this menu modal too, it
    // would hide the parent menu, focusable items and all, from assistive
    // technology.
    <Root open={open} onOpenChange={onOpenChange} modal={false}>
      <Anchor virtualRef={virtualRef} />
      <Portal container={portalRoot}>
        <Content
          asChild
          side="right"
          align="start"
          sideOffset={4}
          alignOffset={-20}
          onInteractOutside={onInteractOutside}
          onFocusOutside={onFocusOutside}
          onKeyDown={onKeyDown}
        >
          <FloatingMenu
            ref={contentRef}
            id={id}
            title={title}
            showTitle={false}
          >
            <MenuContext.Provider value={context}>
              {childrenProp}
            </MenuContext.Provider>
          </FloatingMenu>
        </Content>
      </Portal>
    </Root>
  );
};
