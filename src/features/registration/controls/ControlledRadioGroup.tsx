import { Radio } from 'antd'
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
  optionType?: 'default' | 'button'
}

export const ControlledRadioGroup = ({
  name,
  label,
  help,
  required,
  options,
  optionType = 'button',
}: Props) => {
  const { field, fieldState } = useController<RegistrationFormValues>({ name })

  return (
    <FieldShell
      label={label}
      htmlFor={name}
      help={help}
      error={fieldState.error?.message}
      required={required}
    >
      <Radio.Group
        id={name}
        value={field.value as string | undefined}
        onChange={(e) => field.onChange(e.target.value)}
        optionType={optionType}
        buttonStyle={optionType === 'button' ? 'solid' : undefined}
        options={[...options]}
      />
    </FieldShell>
  )
}
