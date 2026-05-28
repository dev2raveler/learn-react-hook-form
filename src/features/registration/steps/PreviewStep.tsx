import { useState } from 'react'
import { Avatar, Button, Descriptions, Tag } from 'antd'
import { useFormContext } from 'react-hook-form'
import type { RegistrationFormValues } from '../schema'
import {
  Card,
  CardHeader,
  CardTitle,
  CardSubtitle,
  FieldStack,
  PreviewGrid,
  StepHint,
} from '../styles/layout'

export const PreviewStep = () => {
  const { watch } = useFormContext<RegistrationFormValues>()
  const values = watch()
  const [showJson, setShowJson] = useState(false)

  return (
    <Card>
      <CardHeader>
        <StepHint>5 / 5 · 미리보기</StepHint>
        <CardTitle style={{ marginTop: 8 }}>제출 전 마지막 확인</CardTitle>
        <CardSubtitle>아래 정보로 등록 신청합니다. 잘못된 부분이 있으면 이전 단계로 돌아가세요.</CardSubtitle>
      </CardHeader>

      <FieldStack>
        <Descriptions
          bordered
          column={1}
          size="middle"
          title={
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {values.icon ? (
                <Avatar src={values.icon} size={48} />
              ) : (
                <Avatar size={48}>{values.name?.slice(0, 1) || '?'}</Avatar>
              )}
              <div>
                <div style={{ fontSize: 18, fontWeight: 700 }}>
                  {values.name || '(이름 없음)'}
                </div>
                <div style={{ fontSize: 13, color: '#5b6172' }}>
                  {values.type === 'agent' ? 'Agent' : 'Skill'} · {values.category || '미선택'}
                </div>
              </div>
            </div>
          }
        >
          <Descriptions.Item label="식별자">{values.slug || '-'}</Descriptions.Item>
          <Descriptions.Item label="한 줄 설명">{values.tagline || '-'}</Descriptions.Item>
          <Descriptions.Item label="상세 설명">
            <div style={{ whiteSpace: 'pre-wrap' }}>{values.description || '-'}</div>
          </Descriptions.Item>
          <Descriptions.Item label="트리거 키워드">
            {values.triggerKeywords?.length
              ? values.triggerKeywords.map((k) => <Tag key={k}>{k}</Tag>)
              : '-'}
          </Descriptions.Item>
        </Descriptions>

        <PreviewGrid>
          <Descriptions bordered column={1} size="small" title="권한">
            <Descriptions.Item label="모델">{values.model}</Descriptions.Item>
            <Descriptions.Item label="권한 범위">{values.permissionScope}</Descriptions.Item>
            <Descriptions.Item label="최대 토큰">
              {values.maxContextTokens?.toLocaleString()}
            </Descriptions.Item>
            <Descriptions.Item label="허용 도구">
              {values.allowedTools?.length
                ? values.allowedTools.map((t) => <Tag key={t}>{t}</Tag>)
                : '-'}
            </Descriptions.Item>
          </Descriptions>

          <Descriptions bordered column={1} size="small" title="게시">
            <Descriptions.Item label="공개 범위">{values.visibility}</Descriptions.Item>
            <Descriptions.Item label="라이선스">{values.license}</Descriptions.Item>
            <Descriptions.Item label="작성자">{values.authorEmail}</Descriptions.Item>
            <Descriptions.Item label="약관 동의">
              {values.agreeTerms ? '동의함' : '미동의'}
            </Descriptions.Item>
          </Descriptions>
        </PreviewGrid>

        <Descriptions bordered column={1} size="small" title="사용 예시">
          {(values.examples ?? []).map((ex, i) => (
            <Descriptions.Item key={i} label={ex.title || `예시 ${i + 1}`}>
              <div style={{ whiteSpace: 'pre-wrap' }}>{ex.body}</div>
            </Descriptions.Item>
          ))}
        </Descriptions>

        {values.voiceTriggers?.length > 0 && (
          <Descriptions bordered column={1} size="small" title="음성 트리거">
            <Descriptions.Item label="문장">
              {values.voiceTriggers.map((v, i) => (
                <Tag key={i}>{v.phrase}</Tag>
              ))}
            </Descriptions.Item>
          </Descriptions>
        )}

        <div>
          <Button onClick={() => setShowJson((v) => !v)}>
            {showJson ? 'JSON 숨기기' : '원본 JSON 보기'}
          </Button>
          {showJson && (
            <pre
              style={{
                marginTop: 12,
                background: '#0e1117',
                color: '#d6e0ff',
                padding: 16,
                borderRadius: 8,
                fontSize: 12,
                lineHeight: 1.5,
                overflowX: 'auto',
              }}
            >
              {JSON.stringify(values, null, 2)}
            </pre>
          )}
        </div>
      </FieldStack>
    </Card>
  )
}
