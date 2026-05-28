import { Button, message } from 'antd'
import { useFormContext } from 'react-hook-form'
import { stepFieldMap, TOTAL_STEPS, type RegistrationFormValues } from './schema'
import { useRegistrationStore } from './store'
import { NavBar } from './styles/layout'

export const StepNavigator = () => {
  const { trigger, handleSubmit } = useFormContext<RegistrationFormValues>()
  const currentStep = useRegistrationStore((s) => s.currentStep)
  const next = useRegistrationStore((s) => s.next)
  const prev = useRegistrationStore((s) => s.prev)
  const reset = useRegistrationStore((s) => s.reset)

  const isFirst = currentStep === 0
  const isLast = currentStep === TOTAL_STEPS - 1

  const onNext = async () => {
    const fields = stepFieldMap[currentStep]
    const ok = await trigger(fields, { shouldFocus: true })
    if (ok) {
      next()
    } else {
      message.warning('입력값을 확인해 주세요')
    }
  }

  const onSubmit = handleSubmit(
    (values) => {
      console.log('[Registration] submitted →', values)
      message.success('등록 신청이 접수되었습니다 🎉')
      reset()
    },
    () => {
      message.error('아직 채워지지 않은 필수 항목이 있습니다')
    },
  )

  return (
    <NavBar>
      <Button onClick={prev} disabled={isFirst} size="large">
        ← 이전
      </Button>
      {isLast ? (
        <Button type="primary" onClick={onSubmit} size="large">
          등록 신청
        </Button>
      ) : (
        <Button type="primary" onClick={onNext} size="large">
          다음 →
        </Button>
      )}
    </NavBar>
  )
}
