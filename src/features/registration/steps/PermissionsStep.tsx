import { useFormContext } from 'react-hook-form'
import { ControlledCheckboxGroup } from '../controls/ControlledCheckboxGroup'
import { ControlledInputNumber } from '../controls/ControlledInputNumber'
import { ControlledRadioGroup } from '../controls/ControlledRadioGroup'
import { ControlledSelect } from '../controls/ControlledSelect'
import {
  ALLOWED_TOOL_OPTIONS,
  MODEL_OPTIONS,
  PERMISSION_SCOPE_OPTIONS,
} from '../types'
import type { RegistrationFormValues } from '../schema'
import {
  Card,
  CardHeader,
  CardTitle,
  CardSubtitle,
  FieldStack,
  FieldRow,
  StepHint,
} from '../styles/layout'

export const PermissionsStep = () => {
  const { watch } = useFormContext<RegistrationFormValues>()
  const scope = watch('permissionScope')

  const subtitle =
    scope === 'admin'
      ? '⚠️ Admin 권한은 시스템 변경까지 가능합니다. 신중히 선택하세요.'
      : scope === 'write'
        ? 'Write 권한은 파일 편집을 허용합니다.'
        : '읽기 전용 권한입니다.'

  return (
    <Card>
      <CardHeader>
        <StepHint>3 / 5 · 권한 및 기능</StepHint>
        <CardTitle style={{ marginTop: 8 }}>도구·모델·권한을 설정하세요</CardTitle>
        <CardSubtitle>{subtitle}</CardSubtitle>
      </CardHeader>

      <FieldStack>
        <ControlledCheckboxGroup
          name="allowedTools"
          label="허용된 도구"
          help="이 Agent/Skill 이 사용할 수 있는 도구 목록"
          options={ALLOWED_TOOL_OPTIONS}
          required
        />

        <ControlledRadioGroup
          name="model"
          label="기본 모델"
          options={MODEL_OPTIONS}
          required
        />

        <FieldRow>
          <ControlledSelect
            name="permissionScope"
            label="권한 범위"
            options={PERMISSION_SCOPE_OPTIONS}
            required
          />
          <ControlledInputNumber
            name="maxContextTokens"
            label="최대 컨텍스트 토큰"
            min={1000}
            max={200000}
            step={1000}
            suffix="tokens"
            required
          />
        </FieldRow>
      </FieldStack>
    </Card>
  )
}
