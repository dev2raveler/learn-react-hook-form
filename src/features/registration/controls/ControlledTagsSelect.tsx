/* eslint-disable react-hooks/refs -- react-hook-form 의 field.ref 는 콜백 ref 로, useRef 객체가 아닌 RHF 의 등록용 함수임. */
import { Select } from 'antd'
import { useController, type FieldPath } from 'react-hook-form'
import { FieldShell } from './FieldShell'
import type { RegistrationFormValues } from '../schema'

type Props = {
  name: FieldPath<RegistrationFormValues>
  label: string
  placeholder?: string
  help?: string
  required?: boolean
}

export const ControlledTagsSelect = ({ name, label, placeholder, help, required }: Props) => {
  const { field, fieldState } = useController<RegistrationFormValues>({ name })

  return (
    <FieldShell
      label={label}
      htmlFor={name}
      help={help}
      error={fieldState.error?.message}
      required={required}
    >
      <Select
        id={name}
        ref={field.ref}
        mode="tags"
        value={(field.value as string[] | undefined) ?? []}
        onChange={(v) => field.onChange(v)}
        onBlur={field.onBlur}
        placeholder={placeholder}
        tokenSeparators={[',', ' ']}
        status={fieldState.error ? 'error' : undefined}
        size="large"
        style={{ width: '100%' }}
      />
    </FieldShell>
  )
}
