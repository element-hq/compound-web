import { default as React, Ref, RefCallback, KeyboardEvent } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
/**
 * Props injected into the trigger render function.
 *
 * In the "menu" variant, the trigger is also made an item of the parent menu
 * (role "menuitem"), so it must be a single element that spreads the props
 * given and forwards its ref, and must not set its own role or tabIndex: not
 * even to undefined, which would replace the parent menu's.
 */
export type DropdownTriggerProps = {
    /**
     * Set in the "listbox" variant. Absent in the "menu" variant, where the
     * trigger is given the role "menuitem" by the parent menu.
     */
    role?: "combobox";
    "aria-haspopup"?: "listbox" | "menu";
    "aria-labelledby"?: string;
    "aria-controls"?: string;
    "aria-expanded"?: boolean;
    onClick?: () => void;
    onKeyDown?: (e: KeyboardEvent<Element>) => void;
    /**
     * Set in the "menu" variant, where the trigger element is used to position
     * the menu level with it.
     */
    ref?: RefCallback<HTMLElement>;
};
type DropdownProps<K = string> = {
    /**
     * The CSS class name.
     */
    className?: string;
    /**
     * The controlled value of the dropdown.
     */
    value?: K;
    /**
     * The default value of the dropdown, used when uncontrolled.
     */
    defaultValue?: K;
    /**
     * The values of the items presented in the dropdown, in order.
     * These are the values provided back to onValueChange and the values provided
     * to renderItem, if provided.
     */
    values: K[];
    /**
     * The label to display at the top of the dropdown
     * Required because it's unusual not to set this unless making a custom dropdown with a custom trigger,
     * in which case you may explicitly pass null.
     */
    label: string | null;
    /**
     * The help label to display at the bottom of the dropdown
     */
    helpLabel?: string;
    /**
     * Callback for when the value changes.
     * @param value
     */
    onValueChange?: (value: K) => void;
    /**
     * The error message to display.
     */
    error?: string;
    /**
     * The trigger element used to open the menu.
     * Receives the props to apply to the trigger.
     * Default: a button with the selected value or the placeholder text and a chevron down icon.
     */
    trigger?: (props: DropdownTriggerProps) => React.ReactNode;
    /**
     * A function render the node that represent a given item, given the value of that item.
     * To render the placeholder, null is passed.
     */
    renderItem: (value: K | null) => React.ReactNode;
    /**
     * A ref to the default trigger button.
     * Unused if a custom `trigger` is provided.
     */
    ref?: Ref<HTMLButtonElement>;
    /**
     * True to make the dropdown disabled and non-interactive.
     * Default: false.
     */
    disabled?: boolean;
    /**
     * How the values are presented.
     * - `"listbox"`: a list attached below the trigger, as in a form.
     * - `"menu"`: a floating menu of items positioned beside the parent
     *   menu, which only opens and closes on click or keyboard. Must be rendered
     *   inside a Menu or ContextMenu. In a menu shown as a drawer (on mobile),
     *   the items are shown in the drawer itself instead.
     * @default "listbox"
     */
    variant?: "listbox" | "menu";
    /**
     * The accessible name of the menu in the "menu" variant. Defaults to
     * `label` if set. Unused in the "listbox" variant.
     */
    menuTitle?: string;
};
/**
 * A dropdown that lets the user select one of a set of values.
 * The type parameter `K` represents the set of values.
 */
export declare function Dropdown<K extends string | number = string>({ variant, menuTitle, ...props }: DropdownProps<K>): React.JSX.Element;
export {};
//# sourceMappingURL=Dropdown.d.ts.map