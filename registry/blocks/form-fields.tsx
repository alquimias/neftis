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
  useId,
  useRef,
  useState,
} from 'react';
import { es } from '@daypicker/react/locale/es';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';
import { InputField as RegistryInputField, InputGroup as RegistryInputGroup } from '#components/ui/input-group';
import { Checkbox as RegistryCheckbox } from '#components/ui/checkbox';
import { DatePicker, type DatePickerSingleProps } from '#components/ui/date-picker';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '#components/ui/field';
import { Input } from '#components/ui/input';
import { cn } from '#lib/utils';
import { type SizeVariant } from '#lib/size-context';

// ---------------------------------------------------------------------------
// react-hook-form bindings over InputGroup's InputField and Checkbox: each
// field stays an uncontrolled registry component underneath, Controller
// just wires value/onChange/error from the form's state. InputFileField and
// InputNumberField are the controls InputGroup has no equivalent for (a file
// input reports a FileList, and a number input carries stepper buttons), so
// they put Input inside Field.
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

type InputNumberFieldProps = Omit<InputFieldProps, 'type' | 'icon' | 'size'>;

/** Number input in the Field shape, with Input's stepper buttons. InputField
 *  renders it for `type="number"`. */
const InputNumberField = forwardRef<HTMLDivElement, InputNumberFieldProps>(function InputNumberField(
  // `index` is InputGroup's slot, which only its own InputField registers.
  { index: _index, label, labelHidden, value, onChange, error, description, disabled, className, id, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <Field
      ref={ref}
      data-invalid={error ? true : undefined}
      className={cn(disabled && 'pointer-events-none opacity-50', className)}
    >
      <FieldLabel htmlFor={inputId} className={cn(labelHidden && 'sr-only')}>
        {label}
      </FieldLabel>
      <Input
        {...props}
        id={inputId}
        type="number"
        value={value}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        onChange={(event) => onChange?.(event.target.value)}
      />
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      <FieldError>{error}</FieldError>
    </Field>
  );
});

/** InputField with an optional `index` — drop it inside an InputGroup and
 *  it claims the next slot automatically. Used outside one, it opens its
 *  own single-field InputGroup (RegistryInputField always needs one).
 *  `type="number"` renders InputNumberField. */
const InputField = forwardRef<HTMLDivElement, InputFieldProps>(function InputFieldImpl(
  // Named apart from the const: the recursive call below has to reach the
  // forwardRef component, and a same-named function expression shadows it
  // with its own 2-argument render signature.
  { index, description, onChange, ...props },
  ref,
) {
  if (props.type === 'number') {
    const { type: _type, icon: _icon, size: _size, ...numberProps } = props;
    return (
      <InputNumberField
        ref={ref}
        description={description}
        onChange={onChange}
        {...numberProps}
      />
    );
  }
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

/** Local calendar date (no time, no UTC shift) as `yyyy-mm-dd`, the shape
 *  every `type="date"` field in the app stores. Parsed from its own digits
 *  rather than `new Date(iso)`, which reads an unqualified ISO string as UTC
 *  midnight and can land on the previous day west of Greenwich. */
function parseIsoDate(value: unknown): Date | undefined {
  if (typeof value !== 'string') return undefined;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return undefined;
  const [, year, month, day] = match;
  return new Date(Number(year), Number(month) - 1, Number(day));
}

function formatIsoDate(date: Date | undefined): string {
  if (!date) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Spanish words and dates, the default of the two date fields. Each one is a
 *  prop, so a field in another language passes its own. */
const DATE_DEFAULTS = {
  placeholder: 'Selecciona la fecha',
  locale: 'es-CO',
  labels: { time: 'Hora', clear: 'Quitar la fecha' },
} satisfies Partial<DatePickerSingleProps>;

/** The calendar takes its language apart from the field. A field with its own
 *  locale passes the matching one in `calendarProps`. */
const calendarLanguage = (locale: string | undefined) =>
  !locale || locale.startsWith('es') ? { locale: es } : {};

type DateFieldProps = Pick<
  DatePickerSingleProps,
  | 'variant'
  | 'placeholder'
  | 'disabled'
  | 'clearable'
  | 'calendarProps'
  | 'typeable'
  | 'locale'
  | 'labels'
> & {
  label: ReactNode;
  /** `yyyy-mm-dd`, the same shape a native `type="date"` field reports;
   *  empty string is the field's "no date" state. */
  value?: string;
  onChange: (value: string) => void;
  name?: string;
  error?: string;
  /** Keeps the label for screen readers only, for a field whose column
   *  header already names it. */
  hideLabel?: boolean;
  description?: ReactNode;
  size?: SizeVariant;
  id?: string;
  /** Lands on the Field wrapper. */
  className?: string;
};

/** DatePicker in the Field shape (label, description, error), talking
 *  `yyyy-mm-dd` strings at its edges like InputField's `type="date"` does —
 *  DatePicker itself works in `Date` objects, converted right at the call.
 *  The string is parsed from its own digits, never `new Date(iso)`, which
 *  reads an unqualified ISO string as UTC midnight and can land a day early
 *  west of Greenwich. */
function DateField({
  label,
  value,
  onChange,
  name,
  error,
  hideLabel,
  description,
  id,
  className,
  // A form row's date is usually a known value (a birth date, a contract
  // term), not one the person is browsing toward — typing it is faster than
  // opening the calendar every time, so this block defaults DatePicker's own
  // `typeable` to on. Pass `typeable={false}` to go back to pick-only.
  typeable = true,
  calendarProps,
  ...pickerProps
}: DateFieldProps) {
  return (
    <Field data-invalid={error ? true : undefined} className={className}>
      <FieldLabel htmlFor={id} className={cn(hideLabel && 'sr-only')}>
        {label}
      </FieldLabel>
      <DatePicker
        {...DATE_DEFAULTS}
        {...pickerProps}
        calendarProps={{ ...calendarLanguage(pickerProps.locale), ...calendarProps }}
        id={id}
        name={name}
        mode="single"
        typeable={typeable}
        value={parseIsoDate(value)}
        onValueChange={(date) => onChange(formatIsoDate(date))}
      />
      {description ? <FieldDescription className="pl-3">{description}</FieldDescription> : null}
      <FieldError>{error}</FieldError>
    </Field>
  );
}

type FormDateFieldProps<T extends FieldValues> = Omit<DateFieldProps, 'value' | 'onChange' | 'error' | 'name'> & {
  control: Control<T>;
  name: FieldPath<T>;
};

/** Controller binding for DateField: reads and writes through react-hook-
 *  form's field state, including the field's own validation message — the
 *  form side never has to know the control switched to a popover calendar. */
function FormDateField<T extends FieldValues>({ control, name, ...props }: FormDateFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <DateField
          {...props}
          name={field.name}
          value={field.value == null ? '' : String(field.value)}
          onChange={field.onChange}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}

/** `yyyy-mm-ddThh:mm` split into the two halves DatePicker takes. */
function splitDateTime(value: string | undefined): { date: string; time: string | null } {
  const match = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})/.exec(value ?? '');
  return match ? { date: match[1], time: match[2] } : { date: '', time: null };
}

function joinDateTime({ date, time }: { date: string; time: string | null }): string {
  return date && time ? `${date}T${time}` : '';
}

type DateTimeFieldProps = Omit<DateFieldProps, 'value'> &
  Pick<DatePickerSingleProps, 'step' | 'hourCycle'> & {
    /** `yyyy-mm-ddThh:mm` in local time, the shape a native
     *  `type="datetime-local"` field reports; empty string until both the date
     *  and the time are set. */
    value?: string;
  };

/** DateField with a time: DatePicker's date and time segments in the Field
 *  shape, talking local `yyyy-mm-ddThh:mm` strings at its edges. Half a value
 *  (a date without a time, or the reverse) stays on screen and reports `""`,
 *  so no time is ever made up for the person. */
function DateTimeField({
  label,
  value,
  onChange,
  name,
  error,
  hideLabel,
  description,
  id,
  className,
  typeable = true,
  calendarProps,
  ...pickerProps
}: DateTimeFieldProps) {
  const [parts, setParts] = useState(() => splitDateTime(value));
  const [seen, setSeen] = useState(value);
  // Only a value from outside (a loaded record, a form reset) replaces what is
  // on screen: the "" this field reports for half a value must not clear it.
  if (value !== seen) {
    setSeen(value);
    if ((value ?? '') !== joinDateTime(parts)) setParts(splitDateTime(value));
  }
  // Clearing sets the date and the time in the same tick, so each change
  // builds on the latest one rather than on the last render.
  const latest = useRef(parts);
  latest.current = parts;
  const update = (change: Partial<typeof parts>) => {
    const next = { ...latest.current, ...change };
    latest.current = next;
    setParts(next);
    onChange(joinDateTime(next));
  };

  return (
    <Field data-invalid={error ? true : undefined} className={className}>
      <FieldLabel htmlFor={id} className={cn(hideLabel && 'sr-only')}>
        {label}
      </FieldLabel>
      <DatePicker
        {...DATE_DEFAULTS}
        {...pickerProps}
        calendarProps={{ ...calendarLanguage(pickerProps.locale), ...calendarProps }}
        id={id}
        mode="single"
        typeable={typeable}
        aria-label={typeof label === 'string' ? label : undefined}
        value={parseIsoDate(parts.date)}
        onValueChange={(date) => update({ date: formatIsoDate(date) })}
        time={parts.time}
        onTimeChange={(time) => update({ time })}
      />
      {name ? <input type="hidden" name={name} value={joinDateTime(parts)} /> : null}
      {description ? <FieldDescription className="pl-3">{description}</FieldDescription> : null}
      <FieldError>{error}</FieldError>
    </Field>
  );
}

type FormDateTimeFieldProps<T extends FieldValues> = Omit<
  DateTimeFieldProps,
  'value' | 'onChange' | 'error' | 'name'
> & {
  control: Control<T>;
  name: FieldPath<T>;
};

/** Controller binding for DateTimeField. */
function FormDateTimeField<T extends FieldValues>({ control, name, ...props }: FormDateTimeFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <DateTimeField
          {...props}
          name={field.name}
          value={field.value == null ? '' : String(field.value)}
          onChange={field.onChange}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}

interface InputFileFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange' | 'value' | 'size'> {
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

/** Input's file variant in the Field shape (label, description, error). */
const InputFileField = forwardRef<HTMLDivElement, InputFileFieldProps>(function InputFileField(
  { className, label, onChange, onBlur, error, disabled, hideLabel, description, inputRef, id, ...props },
  ref,
) {
  return (
    <Field
      ref={ref}
      data-invalid={error ? true : undefined}
      className={cn(disabled && 'pointer-events-none opacity-50', className)}
    >
      <FieldLabel htmlFor={id} className={cn(hideLabel && 'sr-only')}>
        {label}
      </FieldLabel>
      <Input
        ref={inputRef}
        id={id}
        type="file"
        disabled={disabled}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={error ? true : undefined}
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

export {
  Checkbox,
  DateField,
  DateTimeField,
  InputField,
  InputFileField,
  InputNumberField,
  InputGroup,
  FormInputField,
  FormDateField,
  FormDateTimeField,
};
export type {
  CheckboxProps,
  DateFieldProps,
  DateTimeFieldProps,
  InputFieldProps,
  InputFileFieldProps,
  InputNumberFieldProps,
  FormInputFieldProps,
  FormDateFieldProps,
  FormDateTimeFieldProps,
};
