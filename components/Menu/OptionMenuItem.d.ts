import { ComponentProps, FC } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
import { MenuItem } from './MenuItem';
type Props = Pick<ComponentProps<typeof MenuItem>, "className" | "label" | "onSelect" | "disabled" | "Icon"> & {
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
export declare const OptionMenuItem: FC<Props>;
export {};
//# sourceMappingURL=OptionMenuItem.d.ts.map