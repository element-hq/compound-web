import { FC, ReactNode, RefObject } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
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
export declare const AnchoredMenu: FC<AnchoredMenuProps>;
//# sourceMappingURL=AnchoredMenu.d.ts.map