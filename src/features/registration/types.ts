import type { RegistrationFormValues } from './schema'

export type { RegistrationFormValues }

export type RegistrationType = RegistrationFormValues['type']
export type RegistrationModel = RegistrationFormValues['model']
export type RegistrationPermissionScope = RegistrationFormValues['permissionScope']
export type RegistrationVisibility = RegistrationFormValues['visibility']

export const TYPE_OPTIONS: { label: string; value: RegistrationType }[] = [
  { label: 'Agent', value: 'agent' },
  { label: 'Skill', value: 'skill' },
]

export const CATEGORY_OPTIONS = [
  { label: '개발 / 코딩', value: 'dev' },
  { label: '디자인', value: 'design' },
  { label: '데이터 분석', value: 'data' },
  { label: '문서 / 글쓰기', value: 'writing' },
  { label: '리서치', value: 'research' },
  { label: '운영 / DevOps', value: 'ops' },
  { label: '기타', value: 'misc' },
]

export const ALLOWED_TOOL_OPTIONS = [
  { label: 'Read', value: 'Read' },
  { label: 'Write', value: 'Write' },
  { label: 'Edit', value: 'Edit' },
  { label: 'Bash', value: 'Bash' },
  { label: 'WebFetch', value: 'WebFetch' },
  { label: 'WebSearch', value: 'WebSearch' },
  { label: 'Agent', value: 'Agent' },
]

export const MODEL_OPTIONS: { label: string; value: RegistrationModel }[] = [
  { label: 'Claude Opus (최고 성능)', value: 'opus' },
  { label: 'Claude Sonnet (균형)', value: 'sonnet' },
  { label: 'Claude Haiku (빠름)', value: 'haiku' },
]

export const PERMISSION_SCOPE_OPTIONS: { label: string; value: RegistrationPermissionScope }[] = [
  { label: 'Read — 읽기 전용', value: 'read' },
  { label: 'Write — 파일 편집 가능', value: 'write' },
  { label: 'Admin — 시스템 변경 가능', value: 'admin' },
]

export const VISIBILITY_OPTIONS: { label: string; value: RegistrationVisibility }[] = [
  { label: 'Public — 누구나 사용', value: 'public' },
  { label: 'Team — 우리 팀만', value: 'team' },
  { label: 'Private — 본인만', value: 'private' },
]

export const LICENSE_OPTIONS = [
  { label: 'MIT', value: 'MIT' },
  { label: 'Apache-2.0', value: 'Apache-2.0' },
  { label: 'BSD-3-Clause', value: 'BSD-3-Clause' },
  { label: 'GPL-3.0', value: 'GPL-3.0' },
  { label: 'Proprietary', value: 'Proprietary' },
]
