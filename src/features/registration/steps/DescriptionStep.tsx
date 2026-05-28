import { Button, Input } from 'antd'
import { Controller, useFieldArray, useFormContext } from 'react-hook-form'
import { ControlledTagsSelect } from '../controls/ControlledTagsSelect'
import { ControlledTextArea } from '../controls/ControlledTextArea'
import type { RegistrationFormValues } from '../schema'
import {
  Card,
  CardHeader,
  CardTitle,
  CardSubtitle,
  FieldStack,
  FieldArraySection,
  FieldArrayTitle,
  FieldArrayRow,
  FieldError,
  StepHint,
  VoiceRow,
} from '../styles/layout'

export const DescriptionStep = () => {
  const { control } = useFormContext<RegistrationFormValues>()

  const examples = useFieldArray({ control, name: 'examples' })
  const voiceTriggers = useFieldArray({ control, name: 'voiceTriggers' })

  return (
    <Card>
      <CardHeader>
        <StepHint>2 / 5 · 상세 설명</StepHint>
        <CardTitle style={{ marginTop: 8 }}>어떤 일을 어떻게 하는지 알려주세요</CardTitle>
        <CardSubtitle>
          사용자가 "이 도구를 언제 부르면 좋을까?" 를 한눈에 이해할 수 있게 적어 주세요.
        </CardSubtitle>
      </CardHeader>

      <FieldStack>
        <ControlledTextArea
          name="description"
          label="상세 설명 (마크다운)"
          placeholder="이 도구가 무엇이며 어떤 입력을 받고 어떤 결과를 내는지 자세히 적어 주세요."
          rows={6}
          required
        />

        <ControlledTagsSelect
          name="triggerKeywords"
          label="트리거 키워드"
          placeholder="쉼표나 스페이스로 구분해 입력하세요. 예: review, refactor, bug"
          required
        />

        <FieldArraySection>
          <FieldArrayTitle>사용 예시 (Examples)</FieldArrayTitle>
          {examples.fields.map((row, idx) => (
            <FieldArrayRow key={row.id}>
              <Controller
                control={control}
                name={`examples.${idx}.title`}
                render={({ field, fieldState }) => (
                  <div>
                    <Input
                      {...field}
                      value={field.value ?? ''}
                      placeholder="예시 제목"
                      status={fieldState.error ? 'error' : undefined}
                    />
                    {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                  </div>
                )}
              />
              <Controller
                control={control}
                name={`examples.${idx}.body`}
                render={({ field, fieldState }) => (
                  <div>
                    <Input.TextArea
                      {...field}
                      value={field.value ?? ''}
                      placeholder="예시 본문"
                      rows={2}
                      status={fieldState.error ? 'error' : undefined}
                    />
                    {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                  </div>
                )}
              />
              <Button
                danger
                onClick={() => examples.remove(idx)}
                disabled={examples.fields.length <= 1}
              >
                삭제
              </Button>
            </FieldArrayRow>
          ))}
          <Button type="dashed" onClick={() => examples.append({ title: '', body: '' })}>
            + 예시 추가
          </Button>
        </FieldArraySection>

        <FieldArraySection>
          <FieldArrayTitle>음성 트리거 (Voice Triggers)</FieldArrayTitle>
          {voiceTriggers.fields.length === 0 && (
            <div style={{ fontSize: 12, color: '#888' }}>선택사항. 비워둘 수 있습니다.</div>
          )}
          {voiceTriggers.fields.map((row, idx) => (
            <VoiceRow key={row.id}>
              <Controller
                control={control}
                name={`voiceTriggers.${idx}.phrase`}
                render={({ field, fieldState }) => (
                  <div>
                    <Input
                      {...field}
                      value={field.value ?? ''}
                      placeholder='예: "코드 리뷰해줘"'
                      status={fieldState.error ? 'error' : undefined}
                    />
                    {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                  </div>
                )}
              />
              <Button danger onClick={() => voiceTriggers.remove(idx)}>
                삭제
              </Button>
            </VoiceRow>
          ))}
          <Button type="dashed" onClick={() => voiceTriggers.append({ phrase: '' })}>
            + 음성 트리거 추가
          </Button>
        </FieldArraySection>
      </FieldStack>
    </Card>
  )
}
