import { useEffect } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { useRegistrationStore } from './store'
import type { RegistrationFormDraft, RegistrationFormValues } from './schema'

export const FormPersistBridge = () => {
  const { control } = useFormContext<RegistrationFormValues>()
  const values = useWatch({ control })
  const setSnapshot = useRegistrationStore((s) => s.setSnapshot)

  useEffect(() => {
    setSnapshot(values as unknown as RegistrationFormDraft)
  }, [values, setSnapshot])

  return null
}
