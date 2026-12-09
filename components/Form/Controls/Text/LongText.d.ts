import { default as React, ComponentProps } from '../../../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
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
export declare const LongTextInput: React.ForwardRefExoticComponent<Omit<LongTextProps, "ref"> & React.RefAttributes<HTMLTextAreaElement>>;
/**
 * A styled multi-line text area input wrapped in a `Control` component, for use
 * in Radix forms.
 */
export declare const LongTextControl: React.ForwardRefExoticComponent<Omit<Omit<LongTextProps, "ref"> & React.RefAttributes<HTMLTextAreaElement>, "ref"> & React.RefAttributes<HTMLTextAreaElement>>;
export {};
//# sourceMappingURL=LongText.d.ts.map