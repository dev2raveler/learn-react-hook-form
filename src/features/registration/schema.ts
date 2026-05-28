import { z } from 'zod'

export const registrationSchema = z.object({
  type: z.enum(['agent', 'skill']),
  name: z
    .string()
    .min(2, '이름은 2자 이상이어야 합니다')
    .max(40, '이름은 40자 이하로 입력해 주세요'),
  slug: z
    .string()
    .min(2, 'slug 는 2자 이상이어야 합니다')
    .regex(/^[a-z0-9-]+$/, 'lowercase 영문/숫자/하이픈만 허용됩니다'),
  category: z.string().min(1, '카테고리를 선택해 주세요'),
  tagline: z
    .string()
    .min(4, '한 줄 설명은 4자 이상이어야 합니다')
    .max(80, '한 줄 설명은 80자 이하로 입력해 주세요'),
  icon: z.string().optional(),

  description: z.string().min(20, '상세 설명은 20자 이상이어야 합니다'),
  triggerKeywords: z
    .array(z.string().min(1))
    .min(1, '최소 1개 이상의 트리거 키워드를 입력해 주세요'),
  examples: z
    .array(
      z.object({
        title: z.string().min(1, '예시 제목을 입력해 주세요'),
        body: z.string().min(1, '예시 본문을 입력해 주세요'),
      }),
    )
    .min(1, '최소 1개의 사용 예시가 필요합니다'),
  voiceTriggers: z.array(
    z.object({
      phrase: z.string().min(1, '음성 트리거 문장을 입력해 주세요'),
    }),
  ),

  allowedTools: z.array(z.string()).min(1, '최소 하나의 도구를 선택해 주세요'),
  model: z.enum(['opus', 'sonnet', 'haiku']),
  permissionScope: z.enum(['read', 'write', 'admin']),
  maxContextTokens: z
    .number({ error: '숫자를 입력해 주세요' })
    .int('정수로 입력해 주세요')
    .min(1000, '최소 1,000 이상')
    .max(200000, '최대 200,000 이하'),

  visibility: z.enum(['public', 'team', 'private']),
  license: z.string().min(1, '라이선스를 선택해 주세요'),
  authorEmail: z.email('유효한 이메일을 입력해 주세요'),
  agreeTerms: z.literal(true, { error: '약관에 동의해야 등록할 수 있습니다' }),
})

export type RegistrationFormValues = z.infer<typeof registrationSchema>

export type StepFieldName = keyof RegistrationFormValues

export const stepFieldMap: Record<number, StepFieldName[]> = {
  0: ['type', 'name', 'slug', 'category', 'tagline', 'icon'],
  1: ['description', 'triggerKeywords', 'examples', 'voiceTriggers'],
  2: ['allowedTools', 'model', 'permissionScope', 'maxContextTokens'],
  3: ['visibility', 'license', 'authorEmail', 'agreeTerms'],
  4: [],
}

export const STEPS = [
  { title: '기본 정보', description: '이름·식별자·카테고리' },
  { title: '상세 설명', description: '설명·예시·키워드' },
  { title: '권한 및 기능', description: '도구·모델·권한' },
  { title: '게시 설정', description: '공개 범위·라이선스' },
  { title: '미리보기', description: '확인 후 제출' },
] as const

export const TOTAL_STEPS = STEPS.length

export type RegistrationFormDraft = Omit<RegistrationFormValues, 'agreeTerms'> & {
  agreeTerms: boolean
}

export const DEFAULT_VALUES: RegistrationFormDraft = {
  type: 'agent',
  name: '',
  slug: '',
  category: '',
  tagline: '',
  icon: undefined,
  description: '',
  triggerKeywords: [],
  examples: [{ title: '', body: '' }],
  voiceTriggers: [],
  allowedTools: [],
  model: 'sonnet',
  permissionScope: 'read',
  maxContextTokens: 32000,
  visibility: 'public',
  license: 'MIT',
  authorEmail: 'avenj.dev@gmail.com',
  agreeTerms: false,
}
