'use client';

import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  type ComponentProps,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import {
  Select,
  SelectContent,
  SelectItem as RegistrySelectItem,
  SelectTrigger,
} from '#components/ui/select';
import { Field, FieldDescription, FieldLabel } from '#components/ui/field';
import { cn } from '#lib/utils';
import { type IconComponent } from '#lib/icon-context';

// ---------------------------------------------------------------------------
// SelectField is the whole select as a form row: a FieldLabel over the
// trigger, the popup's items as children, and the validation message the
// trigger already draws under itself. It exists because a labeled select is
// the shape a form repeats, and composing Field + Select + SelectTrigger +
// SelectContent by hand at every row leaves the label, the id wiring and the
// invalid state to be re-derived each time.
//
// Items are indexed here, the same way form-fields' InputGroup indexes its
// fields: the fluid hover highlight walks the popup by `index`, so every
// item needs one, and a form shouldn't have to count its own options.
// ---------------------------------------------------------------------------

type RegistryItemProps = ComponentProps<typeof RegistrySelectItem>;

type SelectItemProps = Omit<RegistryItemProps, 'index'> & { index?: number };

/** SelectItem with an optional `index` — dropped inside a SelectField it
 *  claims the next slot automatically. An item nested deeper (inside a
 *  SelectGroup, or its own wrapper component) still needs an explicit one,
 *  same as installing SelectItem directly. */
const SelectItem = forwardRef<HTMLDivElement, SelectItemProps>(function SelectItem(
  { index = 0, ...props },
  ref,
) {
  return <RegistrySelectItem ref={ref} index={index} {...props} />;
});

interface SelectFieldProps
  extends Omit<HTMLAttributes<HTMLButtonElement>, 'children' | 'defaultValue'> {
  /** Omitted, the trigger stands on its own and the field is label-less. */
  label?: ReactNode;
  /** Keeps the label for screen readers only, for a select whose column
   *  header or surrounding copy already names it. */
  labelHidden?: boolean;
  /** Helper copy under the trigger, read out through Field's
   *  aria-describedby. */
  description?: ReactNode;
  /** The validation message. Drawn by the trigger, which also takes the
   *  aria-invalid; Field turns the label red from the same value. */
  error?: string;
  placeholder?: string;
  icon?: IconComponent;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  name?: string;
  required?: boolean;
  size?: ComponentProps<typeof Select>['size'];
  /** The options: SelectItem children, usually mapped from data. */
  children: ReactNode;
  /** Lands on the trigger, so `w-*` and friends read the way they do on
   *  SelectTrigger itself. The trigger fills its cell by default; pass a
   *  width here to size it to its content instead. */
  className?: string;
  /** Lands on the Field wrapper. */
  fieldClassName?: string;
  contentClassName?: string;
}

/** A labeled select in the Field shape: label, trigger, validation message,
 *  with its items indexed for the popup's fluid hover. */
const SelectField = forwardRef<HTMLButtonElement, SelectFieldProps>(function SelectField(
  {
    label,
    labelHidden,
    description,
    error,
    placeholder,
    icon,
    value,
    defaultValue,
    onValueChange,
    disabled,
    name,
    required,
    size,
    children,
    className,
    fieldClassName,
    contentClassName,
    id,
    ...triggerProps
  },
  ref,
) {
  // One pass over the direct children, like InputGroup's: an item that
  // already carries an index keeps it, so a hand-placed option and a mapped
  // list can sit in the same popup.
  let next = 0;
  const indexed = Children.map(children, (child) => {
    if (!isValidElement(child) || (child.props as { index?: number }).index !== undefined) {
      return child;
    }
    return cloneElement(child, { index: next++ } as { index: number });
  });

  return (
    <Field
      data-invalid={error ? true : undefined}
      className={cn(disabled && 'pointer-events-none opacity-50', fieldClassName)}
    >
      {label ? (
        <FieldLabel htmlFor={id} className={cn(labelHidden && 'sr-only')}>
          {label}
        </FieldLabel>
      ) : null}
      <Select
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
        name={name}
        required={required}
        size={size}
      >
        <SelectTrigger
          ref={ref}
          id={id}
          error={error}
          placeholder={placeholder}
          icon={icon}
          // A labeled field fills its cell, as form-fields' inputs do: the
          // bare trigger is content-wide (it also serves toolbars), which
          // left a select short of the input beside it. A caller that wants
          // the content's width passes its own `w-*`.
          className={cn('w-full', className)}
          {...triggerProps}
        />
        <SelectContent className={contentClassName}>{indexed}</SelectContent>
      </Select>
      {description ? <FieldDescription>{description}</FieldDescription> : null}
    </Field>
  );
});

export { SelectField, SelectItem };
export type { SelectFieldProps, SelectItemProps };
