import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'
import { FormPersistBridge } from './FormPersistBridge'
import { StepIndicator } from './StepIndicator'
import { StepNavigator } from './StepNavigator'
import {
  registrationSchema,
  type RegistrationFormDraft,
  type RegistrationFormValues,
} from './schema'
import { BasicInfoStep } from './steps/BasicInfoStep'
import { DescriptionStep } from './steps/DescriptionStep'
import { PermissionsStep } from './steps/PermissionsStep'
import { PreviewStep } from './steps/PreviewStep'
import { PublishingStep } from './steps/PublishingStep'
import { useRegistrationStore } from './store'
import { MainCol, Page, Shell } from './styles/layout'

const StepBody = ({ step }: { step: number }) => {
  switch (step) {
    case 0:
      return <BasicInfoStep />
    case 1:
      return <DescriptionStep />
    case 2:
      return <PermissionsStep />
    case 3:
      return <PublishingStep />
    case 4:
      return <PreviewStep />
    default:
      return null
  }
}

export const RegistrationForm = () => {
  const initialSnapshot = useRegistrationStore.getState().formSnapshot
  const currentStep = useRegistrationStore((s) => s.currentStep)

  const methods = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: initialSnapshot as unknown as RegistrationFormDraft as RegistrationFormValues,
    mode: 'onBlur',
  })

  return (
    <FormProvider {...methods}>
      <Page>
        <Shell>
          <StepIndicator />
          <MainCol>
            <StepBody step={currentStep} />
            <StepNavigator />
          </MainCol>
        </Shell>
      </Page>
      <FormPersistBridge />
    </FormProvider>
  )
}
