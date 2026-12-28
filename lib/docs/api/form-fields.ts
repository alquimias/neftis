import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const formInputFieldProps: PropDef[] = [
  { name: 'control', type: 'Control<T>', description: "The form's react-hook-form control." },
  { name: 'name', type: 'FieldPath<T>', description: 'Field name, type-checked against T.' },
  { name: 'label', type: 'string', description: 'Field label.' },
  { name: 'description', type: 'ReactNode', description: 'Helper text under the field.' },
  { name: 'icon', type: 'IconComponent', description: 'Leading icon.' },
];

export const dateTimeFieldProps: PropDef[] = [
  { name: 'label', type: 'ReactNode', description: 'Field label.' },
  { name: 'value', type: 'string', description: 'yyyy-mm-ddThh:mm in local time; "" until both the date and the time are set.' },
  { name: 'onChange', type: '(value: string) => void', description: 'Called with the same shape.' },
  { name: 'step', type: 'number', default: '15', description: 'Minutes between the time slots. Any time can be typed.' },
  { name: 'error', type: 'string', description: 'Validation message, shown under the field.' },
];

export const inputFileFieldProps: PropDef[] = [
  { name: 'label', type: 'string', description: 'Field label.' },
  { name: 'onChange', type: '(event: ChangeEvent<HTMLInputElement>) => void', description: 'Called with the native change event.' },
  { name: 'error', type: 'string', description: 'Validation message, shown under the field.' },
  { name: 'description', type: 'ReactNode', description: 'Helper text under the field.' },
];

export const apiReference: ApiTable[] = [
  { title: 'FormInputField', props: formInputFieldProps },
  { title: 'DateTimeField', props: dateTimeFieldProps },
  { title: 'InputFileField', props: inputFileFieldProps },
];
