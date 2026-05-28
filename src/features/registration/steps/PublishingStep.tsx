import { ControlledCheckbox } from '../controls/ControlledCheckbox'
import { ControlledInput } from '../controls/ControlledInput'
import { ControlledRadioGroup } from '../controls/ControlledRadioGroup'
import { ControlledSelect } from '../controls/ControlledSelect'
import { LICENSE_OPTIONS, VISIBILITY_OPTIONS } from '../types'
import {
  Card,
  CardHeader,
  CardTitle,
  CardSubtitle,
  FieldStack,
  FieldRow,
  StepHint,
} from '../styles/layout'

export const PublishingStep = () => {
  return (
    <Card>
      <CardHeader>
        <StepHint>4 / 5 · 게시 설정</StepHint>
        <CardTitle style={{ marginTop: 8 }}>공개 범위와 라이선스를 정하세요</CardTitle>
        <CardSubtitle>등록 후 마켓플레이스에서 어떻게 보일지 결정합니다.</CardSubtitle>
      </CardHeader>

      <FieldStack>
        <ControlledRadioGroup
          name="visibility"
          label="공개 범위"
          options={VISIBILITY_OPTIONS}
          required
        />

        <FieldRow>
          <ControlledSelect
            name="license"
            label="라이선스"
            options={LICENSE_OPTIONS}
            required
          />
          <ControlledInput
            name="authorEmail"
            label="작성자 이메일"
            placeholder="you@example.com"
            required
          />
        </FieldRow>

        <ControlledCheckbox
          name="agreeTerms"
          label="등록 정책 및 이용약관에 동의합니다"
          help="공개 범위가 Public 인 경우 외부에서 검색·설치할 수 있습니다."
        />
      </FieldStack>
    </Card>
  )
}
