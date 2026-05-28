import type { ReactNode } from 'react'
import { FieldWrap, FieldLabel, FieldHelp, FieldError } from '../styles/layout'

type Props = {
  label: string
  htmlFor?: string
  help?: string
  error?: string
  required?: boolean
  children: ReactNode
}

export const FieldShell = ({ label, htmlFor, help, error, required, children }: Props) => {
  return (
    <FieldWrap>
      <FieldLabel htmlFor={htmlFor}>
        {label}
        {required && <span style={{ color: '#e0364f', marginLeft: 4 }}>*</span>}
      </FieldLabel>
      {children}
      {help && !error && <FieldHelp>{help}</FieldHelp>}
      {error && <FieldError>{error}</FieldError>}
    </FieldWrap>
  )
}
