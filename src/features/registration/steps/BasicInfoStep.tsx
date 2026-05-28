import { useFormContext } from 'react-hook-form'
import { ControlledInput } from '../controls/ControlledInput'
import { ControlledSelect } from '../controls/ControlledSelect'
import { ControlledRadioGroup } from '../controls/ControlledRadioGroup'
import { ControlledUpload } from '../controls/ControlledUpload'
import { CATEGORY_OPTIONS, TYPE_OPTIONS } from '../types'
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

export const BasicInfoStep = () => {
  const { watch } = useFormContext<RegistrationFormValues>()
  const type = watch('type')

  return (
    <Card>
      <CardHeader>
        <StepHint>1 / 5 · 기본 정보</StepHint>
        <CardTitle style={{ marginTop: 8 }}>
          {type === 'agent' ? 'Agent' : 'Skill'} 의 기본 정보를 입력하세요
        </CardTitle>
        <CardSubtitle>이름·식별자·카테고리만 채워도 다음 단계로 넘어갈 수 있습니다.</CardSubtitle>
      </CardHeader>

      <FieldStack>
        <ControlledRadioGroup
          name="type"
          label="등록 종류"
          options={TYPE_OPTIONS}
          required
          help="Agent 는 자체 워크플로를 가진 도우미, Skill 은 특정 작업을 수행하는 단일 능력입니다."
        />

        <FieldRow>
          <ControlledInput
            name="name"
            label="이름"
            placeholder="예: Code Reviewer"
            required
          />
          <ControlledInput
            name="slug"
            label="식별자 (slug)"
            placeholder="code-reviewer"
            help="URL 과 import 에 쓰입니다. lowercase, 숫자, 하이픈만"
            required
          />
        </FieldRow>

        <FieldRow>
          <ControlledSelect
            name="category"
            label="카테고리"
            placeholder="선택"
            options={CATEGORY_OPTIONS}
            required
          />
          <ControlledInput
            name="tagline"
            label="한 줄 설명"
            placeholder="이 도구를 한 문장으로 설명해 주세요"
            required
          />
        </FieldRow>

        <ControlledUpload name="icon" label="아이콘" />
      </FieldStack>
    </Card>
  )
}
