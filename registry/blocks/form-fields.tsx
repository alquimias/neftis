'use client';

import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  type ChangeEvent,
  type ComponentProps,
  type FocusEvent,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';
import { InputField as RegistryInputField, InputGroup as RegistryInputGroup } from '#components/ui/input-group';
import { Checkbox as RegistryCheckbox } from '#components/ui/checkbox';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '#components/ui/field';
import { cn } from '#lib/utils';
import { useShape } from '#lib/shape-context';
import { useSize } from '#lib/size-context';

// ---------------------------------------------------------------------------
// react-hook-form bindings over InputGroup's InputField and Checkbox: each
// field stays an uncontrolled registry component underneath, Controller
// just wires value/onChange/error from the form's state. InputFileField is
// the one control InputGroup has no equivalent for (a file input reports a
// FileList, not a string), so it goes through Field directly.
// ---------------------------------------------------------------------------

type GroupProps = HTMLAttributes<HTMLDivElement> & { size?: 'default' | 'compact' };

/** InputGroup wrapper that assigns `index` to every direct child that omits
 *  one, over one pass of its own children — so a form's fields don't each
 *  have to track their position in the group. A field nested deeper (inside
 *  its own wrapper component) needs an explicit `index`, same as installing
 *  InputField directly. */
function InputGroup({ children, ...props }: GroupProps) {
  let next = 0;
  const indexed = Children.map(children, (child) => {
    if (!isValidElement(child) || (child.props as { index?: number }).index !== undefined) {
      return child;
    }
    return cloneElement(child, { index: next++ } as { index: number });
  });
  return <RegistryInputGroup {...props}>{indexed}</RegistryInputGroup>;
}

type RegistryFieldProps = ComponentProps<typeof RegistryInputField>;

type InputFieldProps = Omit<RegistryFieldProps, 'index' | 'onChange'> & {
  index?: number;
  description?: ReactNode;
  onChange?: (value: string) => void;
};

/** InputField with an optional `index` — drop it inside an InputGroup and
 *  it claims the next slot automatically. Used outside one, it opens its
 *  own single-field InputGroup (RegistryInputField always needs one). */
const InputField = forwardRef<HTMLDivElement, InputFieldProps>(function InputFieldImpl(
  // Named apart from the const: the recursive call below has to reach the
  // forwardRef component, and a same-named function expression shadows it
  // with its own 2-argument render signature.
  { index, description, onChange, ...props },
  ref,
) {
  if (index === undefined) {
    return (
      <InputGroup>
        <InputField ref={ref} index={0} description={description} onChange={onChange} {...props} />
      </InputGroup>
    );
  }
  return (
    <div ref={ref} className="flex flex-col gap-1">
      <RegistryInputField index={index} onChange={onChange ?? (() => {})} {...props} />
      {description ? <FieldDescription className="pl-3">{description}</FieldDescription> : null}
    </div>
  );
});

type FormInputFieldProps<T extends FieldValues> = Omit<
  InputFieldProps,
  'value' | 'onChange' | 'error' | 'onBlur' | 'name'
> & {
  control: Control<T>;
  name: FieldPath<T>;
};

/** Controller binding for InputField: reads and writes through react-hook-
 *  form's field state, including the field's own validation message. */
function FormInputField<T extends FieldValues>({ control, name, ...props }: FormInputFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <InputField
          {...props}
          name={field.name}
          value={field.value == null ? '' : String(field.value)}
          onChange={field.onChange}
          onBlur={field.onBlur}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}

interface InputFileFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange' | 'value'> {
  label: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  className?: string;
  hideLabel?: boolean;
  description?: ReactNode;
  inputRef?: Ref<HTMLInputElement>;
}

/** File input in the Field shape (label, description, error), styled like
 *  Input's own file: variant. No registry primitive wraps a native file
 *  input today, so this talks to the DOM control directly. */
const InputFileField = forwardRef<HTMLDivElement, InputFileFieldProps>(function InputFileField(
  { className, label, onChange, onBlur, error, disabled, hideLabel, description, inputRef, id, ...props },
  ref,
) {
  const shape = useShape();
  const sizeClasses = useSize();
  return (
    <Field
      ref={ref}
      data-invalid={error ? true : undefined}
      className={cn(disabled && 'pointer-events-none opacity-50', className)}
    >
      <FieldLabel htmlFor={id} className={cn(hideLabel && 'sr-only')}>
        {label}
      </FieldLabel>
      <input
        ref={inputRef}
        id={id}
        type="file"
        disabled={disabled}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={error ? true : undefined}
        className={cn(
          'w-full min-w-0 border border-border bg-transparent text-foreground outline-none',
          'hover:bg-hover transition-[background-color,border-color] duration-80',
          'aria-invalid:border-destructive/50 focus:border-foreground/40',
          'file:mr-2 file:cursor-pointer file:border-0 file:bg-transparent file:p-0 file:text-foreground',
          shape.input,
          sizeClasses.control,
          sizeClasses.px,
        )}
        {...props}
      />
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      <FieldError>{error}</FieldError>
    </Field>
  );
});

type CheckboxProps = ComponentProps<typeof RegistryCheckbox> & {
  label?: ReactNode;
  labelClassName?: string;
  fieldClassName?: string;
};

/** Registry Checkbox with its label attached — the bare control alone stays
 *  in `#components/ui/checkbox`. */
function Checkbox({ label, labelClassName, fieldClassName, id, className, ...props }: CheckboxProps) {
  if (!label) return <RegistryCheckbox id={id} className={className} {...props} />;
  return (
    <FieldLabel
      htmlFor={id}
      className={cn('inline-flex w-fit cursor-pointer items-center gap-2', fieldClassName, labelClassName)}
    >
      <RegistryCheckbox id={id} className={className} {...props} />
      <span>{label}</span>
    </FieldLabel>
  );
}

export { Checkbox, InputField, InputFileField, InputGroup, FormInputField };
export type { CheckboxProps, InputFieldProps, InputFileFieldProps, FormInputFieldProps };
