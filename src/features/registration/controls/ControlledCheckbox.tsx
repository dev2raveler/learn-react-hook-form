import { Checkbox } from 'antd'
import { useController, type FieldPath } from 'react-hook-form'
import { FieldWrap, FieldError, FieldHelp } from '../styles/layout'
import type { RegistrationFormValues } from '../schema'

type Props = {
  name: FieldPath<RegistrationFormValues>
  label: string
  help?: string
}

export const ControlledCheckbox = ({ name, label, help }: Props) => {
  const { field, fieldState } = useController<RegistrationFormValues>({ name })

  return (
    <FieldWrap>
      <Checkbox
        checked={Boolean(field.value)}
        onChange={(e) => field.onChange(e.target.checked)}
        onBlur={field.onBlur}
      >
        {label}
      </Checkbox>
      {help && !fieldState.error && <FieldHelp>{help}</FieldHelp>}
      {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
    </FieldWrap>
  )
}
