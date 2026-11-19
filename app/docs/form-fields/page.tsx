'use client';

import { useForm } from 'react-hook-form';
import { FormInputField, Checkbox, InputGroup } from '#registry/blocks/form-fields';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { apiReference } from '#lib/docs/api/form-fields';

const basicCode = `import { useForm } from "react-hook-form";
import { FormInputField, Checkbox, InputGroup } from "@/components/form-fields";

type Values = { email: string; remember: boolean };

function Example() {
  const { control } = useForm<Values>({ defaultValues: { email: "", remember: false } });
  return (
    <InputGroup className="gap-4">
      <FormInputField control={control} name="email" label="Email" />
    </InputGroup>
  );
}`;

function FormFieldsExample() {
  const { control } = useForm<{ email: string }>({ defaultValues: { email: '' } });
  return (
    <InputGroup className="w-full max-w-sm gap-4">
      <FormInputField control={control} name="email" label="Email" placeholder="jane@example.com" />
      <Checkbox id="form-fields-remember" label="Remember me" />
    </InputGroup>
  );
}

export default function FormFieldsDoc() {
  return (
    <DocPage
      title="Form fields"
      slug="form-fields"
      description="react-hook-form Controller bindings over InputField and Checkbox, plus InputFileField for native file inputs in the Field shape."
    >
      <DocSection title="Basic">
        <p className="text-site-body text-muted-foreground">
          Each control stays InputGroup&rsquo;s own InputField underneath; FormInputField only
          wires value, onChange and the field&rsquo;s validation message from react-hook-form.
        </p>
        <ComponentPreview code={basicCode}>
          <FormFieldsExample />
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={apiReference[0].props} />
        <PropsTable props={apiReference[1].props} />
      </DocSection>
    </DocPage>
  );
}
