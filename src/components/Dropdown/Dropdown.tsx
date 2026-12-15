/*
 * Copyright 2024 New Vector Ltd.
 * Copyright 2026 Element Creations Ltd.
 *
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
 * Please see LICENSE files in the repository root for full details.
 */

import ChevronDownIcon from "@vector-im/compound-design-tokens/assets/web/icons/chevron-down";
import CheckIcon from "@vector-im/compound-design-tokens/assets/web/icons/check";
import ErrorIcon from "@vector-im/compound-design-tokens/assets/web/icons/error-solid";

import React, {
  type Dispatch,
  type HTMLProps,
  memo,
  type Ref,
  type RefCallback,
  type RefObject,
  type SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  useMemo,
  useId,
} from "react";

import classNames from "classnames";

import styles from "./Dropdown.module.css";
import { AnchoredMenu } from "../Menu/AnchoredMenu";
import { MenuContext } from "../Menu/MenuContext";
import { MenuItem } from "../Menu/MenuItem";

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
export function Dropdown<K extends string | number = string>({
  variant = "listbox",
  menuTitle,
  ...props
}: DropdownProps<K>) {
  if (variant === "menu") {
    return <MenuDropdown<K> menuTitle={menuTitle} {...props} />;
  }
  // menuTitle is left out so it isn't passed on to the listbox's trigger button
  return <ListboxDropdown<K> {...props} />;
}

function ListboxDropdown<K extends string | number>({
  className,
  label,
  helpLabel,
  onValueChange,
  error,
  value: controlledValue,
  defaultValue,
  values,
  renderItem,
  trigger,
  ref,
  disabled = false,
  ...props
}: Omit<DropdownProps<K>, "variant" | "menuTitle">) {
  const [value, setValue] = useDropdownValue(
    controlledValue,
    defaultValue,
    onValueChange,
  );

  const [open, setOpen, dropdownRef] = useOpen();
  const { listRef, onComboboxKeyDown, onOptionKeyDown } = useKeyboardShortcut(
    open,
    setOpen,
    setValue,
  );

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    // Focus the button when the value is set
    // Test if the value is undefined to avoid focusing on the first render
    if (value !== null) buttonRef.current?.focus();
  }, [value]);

  const contentClasses = classNames(styles.content, {
    [styles.open]: open,
    [styles.seamless]: !trigger,
  });

  /**
   * Ids for accessibility.
   */
  const labelId = useId();
  const contentId = useId();

  const combinedRef = (element: HTMLButtonElement | null) => {
    buttonRef.current = element;
    if (typeof ref === "function") {
      ref(element);
    } else if (ref) {
      ref.current = element;
    }
  };

  const onClick = useCallback(() => {
    if (disabled) return;

    setOpen((_open) => !_open);
  }, [setOpen, disabled]);

  const triggerProps: DropdownTriggerProps = {
    role: "combobox",
    "aria-haspopup": "listbox",
    "aria-controls": contentId,
    "aria-expanded": open,
    onClick: onClick,
    onKeyDown: onComboboxKeyDown,
  };

  if (label) triggerProps["aria-labelledby"] = labelId;

  return (
    <DropdownInternal
      containerRef={dropdownRef}
      className={className}
      label={label}
      labelId={labelId}
      helpLabel={helpLabel}
      error={error}
      disabled={disabled}
      open={open}
      value={value}
      renderItem={renderItem}
      trigger={trigger}
      triggerProps={triggerProps}
      buttonRef={combinedRef}
      buttonProps={props}
    >
      <div className={contentClasses}>
        <ul
          ref={listRef}
          id={contentId}
          role="listbox"
          className={styles.content}
        >
          {values.map((v) => (
            <DropdownItem
              key={v}
              isDisplayed={open}
              isSelected={value === v}
              onClick={() => {
                setOpen(false);
                setValue(v);
              }}
              onKeyDown={(e) => onOptionKeyDown(e, v)}
            >
              {renderItem(v)}
            </DropdownItem>
          ))}
        </ul>
      </div>
    </DropdownInternal>
  );
}

function MenuDropdown<K extends string | number>({
  className,
  label,
  helpLabel,
  onValueChange,
  error,
  value: controlledValue,
  defaultValue,
  values,
  renderItem,
  trigger,
  ref,
  disabled = false,
  menuTitle,
  ...props
}: Omit<DropdownProps<K>, "variant">) {
  const [value, setValue] = useDropdownValue(
    controlledValue,
    defaultValue,
    onValueChange,
  );

  const [open, setOpen] = useState(false);
  const parentContext = useContext(MenuContext);
  if (!parentContext) {
    throw new Error(
      'Dropdown with variant="menu" must be rendered inside a Menu or ContextMenu',
    );
  }
  const labelId = useId();
  const contentId = useId();

  const triggerRef = useRef<HTMLElement | null>(null);
  const setTriggerRef = useCallback(
    (element: HTMLElement | null) => {
      triggerRef.current = element;
      if (typeof ref === "function") {
        ref(element as HTMLButtonElement | null);
      } else if (ref) {
        ref.current = element as HTMLButtonElement | null;
      }
    },
    [ref],
  );

  // Span the parent menu horizontally and the trigger vertically, so the menu
  // goes beside the parent menu level with the trigger, like a submenu.
  const anchor = useCallback((): DOMRect => {
    const triggerRect =
      triggerRef.current?.getBoundingClientRect() ?? new DOMRect();
    const parentRect =
      parentContext.contentRef?.current?.getBoundingClientRect();
    if (!parentRect) return triggerRect;
    return new DOMRect(
      parentRect.x,
      triggerRect.y,
      parentRect.width,
      triggerRect.height,
    );
  }, [parentContext]);

  const onClick = useCallback(() => {
    if (disabled) return;
    setOpen((open) => !open);
  }, [disabled]);

  // Open with the arrow key pointing towards the menu, as for a submenu
  const onKeyDown = useCallback(
    (e: KeyboardEvent<Element>) => {
      if (disabled) return;
      const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
      if (e.key === (rtl ? "ArrowLeft" : "ArrowRight")) {
        e.preventDefault();
        setOpen(true);
      }
    },
    [disabled],
  );

  // The trigger is an item of the parent menu, so that it can be reached with
  // the arrow keys. Selecting it (by click, Enter or Space) clicks it, which
  // toggles the menu, and must not close the parent menu.
  const MenuItemWrapper = parentContext.MenuItemWrapper;
  const wrapTrigger = useCallback(
    (trigger: React.ReactNode) =>
      MenuItemWrapper ? (
        <MenuItemWrapper
          onSelect={(e) => e.preventDefault()}
          disabled={disabled}
        >
          {trigger}
        </MenuItemWrapper>
      ) : (
        trigger
      ),
    [MenuItemWrapper, disabled],
  );

  // Plain items, without radios: the current value isn't shown in the menu.
  // An option to use radio items could be added if needed.
  const items = values.map((v) => (
    <MenuItem
      key={v}
      label={renderItem(v)}
      onSelect={() => setValue(v)}
      hideChevron
    />
  ));

  // In a menu shown as a drawer, show the items in the drawer itself, as
  // SubMenu does.
  if (parentContext.MenuItemWrapper == null) {
    return (
      <div role="group" aria-label={menuTitle ?? label ?? undefined}>
        {items}
      </div>
    );
  }

  const triggerProps: DropdownTriggerProps = {
    "aria-haspopup": "menu",
    "aria-controls": open ? contentId : undefined,
    "aria-expanded": open,
    onClick,
    onKeyDown,
    ref: setTriggerRef,
  };
  if (label) triggerProps["aria-labelledby"] = labelId;

  return (
    <DropdownInternal
      className={className}
      label={label}
      labelId={labelId}
      helpLabel={helpLabel}
      error={error}
      disabled={disabled}
      open={open}
      value={value}
      renderItem={renderItem}
      trigger={trigger}
      triggerProps={triggerProps}
      wrapTrigger={wrapTrigger}
      buttonRef={setTriggerRef}
      buttonProps={{ type: "button", ...props }}
    >
      <AnchoredMenu
        id={contentId}
        title={menuTitle ?? label ?? ""}
        open={open}
        onOpenChange={setOpen}
        anchor={anchor}
        triggerRef={triggerRef}
      >
        {items}
      </AnchoredMenu>
    </DropdownInternal>
  );
}

/**
 * Manages the dropdown's value, which may be controlled or uncontrolled.
 */
function useDropdownValue<K>(
  controlledValue: K | undefined,
  defaultValue: K | undefined,
  onValueChange: ((value: K) => void) | undefined,
): [K | null, (value: K) => void] {
  const [uncontrolledValue, setUncontrolledValue] = useState<K | undefined>(
    defaultValue,
  );
  const value = controlledValue ?? uncontrolledValue ?? null;

  const setValue = useCallback(
    (value: K) => {
      setUncontrolledValue(value);
      onValueChange?.(value);
    },
    [onValueChange],
  );

  return [value, setValue];
}

type DropdownInternalProps<K> = {
  containerRef?: Ref<HTMLDivElement>;
  className?: string;
  label: string | null;
  labelId: string;
  helpLabel?: string;
  error?: string;
  disabled: boolean;
  open: boolean;
  value: K | null;
  renderItem: (value: K | null) => React.ReactNode;
  trigger?: (props: DropdownTriggerProps) => React.ReactNode;
  triggerProps: DropdownTriggerProps;
  /**
   * Wraps the trigger, whether custom or default, eg. to make it a menu item.
   */
  wrapTrigger?: (trigger: React.ReactNode) => React.ReactNode;
  /**
   * The ref for the default trigger button. Applied after `triggerProps`, so
   * it takes precedence over `triggerProps.ref`.
   */
  buttonRef: Ref<HTMLButtonElement>;
  /**
   * Extra props for the default trigger button.
   */
  buttonProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  /**
   * The list of values (the listbox or menu).
   */
  children: React.ReactNode;
};

/**
 * The parts common to both variants of the dropdown: the label, the trigger,
 * the help label and the error message, around the list of values.
 */
function DropdownInternal<K>({
  containerRef,
  className,
  label,
  labelId,
  helpLabel,
  error,
  disabled,
  open,
  value,
  renderItem,
  trigger,
  triggerProps,
  wrapTrigger = (trigger) => trigger,
  buttonRef,
  buttonProps,
  children,
}: DropdownInternalProps<K>) {
  const currentContent = useMemo(() => renderItem(value), [value, renderItem]);

  const buttonClasses = classNames({
    [styles["trigger-button"]]: true,
    [styles.placeholder]: value === null,
    [styles["open-trigger"]]: open,
    [styles["disabled-trigger"]]: disabled,
  });

  return (
    <div
      ref={containerRef}
      className={classNames(className, styles.container)}
      aria-invalid={Boolean(error)}
    >
      {label && (
        <label
          id={labelId}
          className={classNames({ [styles.disabled]: disabled })}
        >
          {label}
        </label>
      )}
      {wrapTrigger(
        trigger ? (
          trigger(triggerProps)
        ) : (
          <button
            className={buttonClasses}
            {...triggerProps}
            ref={buttonRef}
            {...buttonProps}
            disabled={disabled}
          >
            {currentContent}
            <ChevronDownIcon
              className={styles.chevron}
              width="24"
              height="24"
            />
          </button>
        ),
      )}
      {children}
      {!error && helpLabel && <span className={styles.help}>{helpLabel}</span>}
      {error && (
        <span className={styles.error}>
          <ErrorIcon width="20" height="20" />
          {error}
        </span>
      )}
    </div>
  );
}

type DropdownItemProps = HTMLProps<HTMLLIElement> & {
  /**
   * Whether the dropdown item is selected.
   */
  isSelected: boolean;
  /**
   * Whether the dropdown item is displayed.
   */
  isDisplayed: boolean;
  /**
   * The content to display in the dropdown item.
   */
  children: React.ReactNode;
};

/**
 * A dropdown item component.
 */
const DropdownItem = memo(function DropdownItem({
  children,
  isSelected,
  isDisplayed,
  ...props
}: DropdownItemProps) {
  const ref = useRef<HTMLLIElement>(null);

  // Focus the item if the dropdown is open and the item is already selected
  useEffect(() => {
    if (isSelected && isDisplayed) {
      ref.current?.focus();
    }
  }, [isSelected, isDisplayed]);

  return (
    <li
      tabIndex={0}
      role="option"
      ref={ref}
      aria-selected={isSelected}
      {...props}
    >
      <span>{children}</span>{" "}
      {isSelected && <CheckIcon width="20" height="20" />}
    </li>
  );
});

/**
 * A hook to manage the open state of the dropdown.
 */
function useOpen(): [
  boolean,
  Dispatch<SetStateAction<boolean>>,
  RefObject<HTMLDivElement | null>,
] {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  // If the user clicks outside the dropdown, close it
  useEffect(() => {
    const closeIfOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("click", closeIfOutside);
    return () => document.removeEventListener("click", closeIfOutside);
  }, [setOpen]);

  return [open, setOpen, ref];
}

/**
 * A hook to manage the keyboard shortcuts of the dropdown.
 * @param open - the dropdown open state.
 * @param setOpen - the dropdown open state setter.
 * @param setValue - set the selected value and text
 */
function useKeyboardShortcut<K extends string | number>(
  open: boolean,
  setOpen: Dispatch<SetStateAction<boolean>>,
  setValue: (value: K) => void,
) {
  const listRef = useRef<HTMLUListElement>(null);
  const onComboboxKeyDown = useCallback(
    ({ key }: KeyboardEvent) => {
      switch (key) {
        // Enter and Space already managed because it's a button
        case "Escape":
          setOpen(false);
          break;
        case "ArrowDown":
          setOpen(true);
          // If open, focus the first element
          if (open) {
            (listRef.current?.firstElementChild as HTMLElement)?.focus();
          }
          break;
        case "ArrowUp":
          setOpen(true);
          break;
        case "Home": {
          setOpen(true);
          // Wait for the dropdown to be opened
          Promise.resolve().then(() => {
            (listRef.current?.firstElementChild as HTMLElement)?.focus();
          });
          break;
        }
        case "End": {
          setOpen(true);
          // Wait for the dropdown to be opened
          Promise.resolve().then(() => {
            (listRef.current?.lastElementChild as HTMLElement)?.focus();
          });
          break;
        }
      }
    },
    [listRef, open, setOpen],
  );

  const onOptionKeyDown = useCallback(
    (evt: KeyboardEvent, value: K) => {
      const { key, altKey } = evt;
      evt.stopPropagation();
      evt.preventDefault();

      switch (key) {
        case "Enter":
        case " ": {
          setValue(value);
          setOpen(false);
          break;
        }
        case "Tab":
        case "Escape":
          setOpen(false);
          break;
        case "ArrowDown": {
          const currentFocus = document.activeElement;
          if (listRef.current?.contains(currentFocus) && currentFocus) {
            (currentFocus.nextElementSibling as HTMLElement)?.focus();
          }
          break;
        }
        case "ArrowUp": {
          if (altKey) {
            setValue(value);
            setOpen(false);
          } else {
            const currentFocus = document.activeElement;
            if (listRef.current?.contains(currentFocus) && currentFocus) {
              (currentFocus.previousElementSibling as HTMLElement)?.focus();
            }
          }
          break;
        }
        case "Home": {
          (listRef.current?.firstElementChild as HTMLElement)?.focus();
          break;
        }
        case "End": {
          (listRef.current?.lastElementChild as HTMLElement)?.focus();
          break;
        }
      }
    },
    [listRef, setValue, setOpen],
  );

  return { listRef, onComboboxKeyDown, onOptionKeyDown };
}
