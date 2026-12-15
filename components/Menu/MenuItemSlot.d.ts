import { FC, ReactElement } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
interface Props {
    /**
     * Event callback for when the item is selected via mouse, touch, or keyboard,
     * after the child's own click handler. Enter and Space click the child, so
     * the child's click handler should do the item's work. Calling
     * event.preventDefault in this handler keeps the menu open.
     * By default, selecting the item closes the menu.
     */
    onSelect?: (e: Event) => void;
    /**
     * Whether the item is disabled: it can't be selected, and the arrow keys
     * skip it.
     */
    disabled?: boolean;
    /**
     * The element to make a menu item, such as a button. It must be a single
     * element that spreads the props given to it and forwards its ref, and must
     * not set its own role or tabIndex: not even to undefined, which would
     * replace the menu's.
     */
    children: ReactElement;
}
/**
 * Makes an element that isn't a MenuItem, such as an icon button within some
 * other content, an item of the menu it is in, so that it can be reached with
 * the arrow keys. Unlike MenuItem, it adds no styles of its own.
 *
 * Outside a menu, or in a menu shown as a drawer, the element is rendered as
 * it is.
 */
export declare const MenuItemSlot: FC<Props>;
export {};
//# sourceMappingURL=MenuItemSlot.d.ts.map