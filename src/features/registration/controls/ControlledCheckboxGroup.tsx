import { Checkbox } from 'antd'
import { useController, type FieldPath } from 'react-hook-form'
import { FieldShell } from './FieldShell'
import type { RegistrationFormValues } from '../schema'

type Option = { label: string; value: string }

type Props = {
  name: FieldPath<RegistrationFormValues>
  label: string
  help?: string
  required?: boolean
  options: readonly Option[]
}

export const ControlledCheckboxGroup = ({ name, label, help, required, options }: Props) => {
  const { field, fieldState } = useController<RegistrationFormValues>({ name })

  return (
    <FieldShell
      label={label}
      htmlFor={name}
      help={help}
      error={fieldState.error?.message}
      required={required}
    >
      <Checkbox.Group<string>
        value={(field.value as string[] | undefined) ?? []}
        onChange={(values) => field.onChange(values)}
        options={[...options]}
      />
    </FieldShell>
  )
}
