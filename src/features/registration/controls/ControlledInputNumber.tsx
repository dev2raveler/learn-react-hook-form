/* eslint-disable react-hooks/refs -- react-hook-form 의 field.ref 는 콜백 ref 로, useRef 객체가 아닌 RHF 의 등록용 함수임. */
import { InputNumber } from 'antd'
import { useController, type FieldPath } from 'react-hook-form'
import { FieldShell } from './FieldShell'
import type { RegistrationFormValues } from '../schema'

type Props = {
  name: FieldPath<RegistrationFormValues>
  label: string
  help?: string
  required?: boolean
  min?: number
  max?: number
  step?: number
  suffix?: string
}

export const ControlledInputNumber = ({
  name,
  label,
  help,
  required,
  min,
  max,
  step = 1,
  suffix,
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
      <InputNumber
        id={name}
        ref={field.ref}
        value={(field.value as number | undefined) ?? null}
        onChange={(v) => field.onChange(v ?? undefined)}
        onBlur={field.onBlur}
        min={min}
        max={max}
        step={step}
        addonAfter={suffix}
        status={fieldState.error ? 'error' : undefined}
        size="large"
        style={{ width: '100%' }}
      />
    </FieldShell>
  )
}
