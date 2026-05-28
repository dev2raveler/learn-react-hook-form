/* eslint-disable react-hooks/refs -- react-hook-form 의 field.ref 는 콜백 ref 로, useRef 객체가 아닌 RHF 의 등록용 함수임. */
import { Input } from 'antd'
import { useController, type FieldPath } from 'react-hook-form'
import { FieldShell } from './FieldShell'
import type { RegistrationFormValues } from '../schema'

type Props = {
  name: FieldPath<RegistrationFormValues>
  label: string
  placeholder?: string
  help?: string
  required?: boolean
  prefix?: string
}

export const ControlledInput = ({ name, label, placeholder, help, required, prefix }: Props) => {
  const { field, fieldState } = useController<RegistrationFormValues>({ name })

  return (
    <FieldShell
      label={label}
      htmlFor={name}
      help={help}
      error={fieldState.error?.message}
      required={required}
    >
      <Input
        id={name}
        ref={field.ref}
        name={field.name}
        value={(field.value as string | undefined) ?? ''}
        onChange={(e) => field.onChange(e.target.value)}
        onBlur={field.onBlur}
        placeholder={placeholder}
        prefix={prefix}
        status={fieldState.error ? 'error' : undefined}
        size="large"
      />
    </FieldShell>
  )
}
