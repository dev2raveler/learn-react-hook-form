# react-hook-form 학습 가이드

이 레포는 `useForm`, `useFormContext`, `useController`, `Controller`, `useFieldArray`,
`useWatch` 를 **하나의 폼 안에서 각자의 역할이 명확히 드러나도록** 함께 사용하는
멀티 스텝 등록 폼 예제입니다. 이 문서는 레포의 코드를 읽기 전·중·후에 참고할 수
있도록 사용된 API 와 그 사용 사례를 모두 설명합니다.

> 사전 조건: React 19, TypeScript, react-hook-form 7.76.x 기준. UI 는 antd 6,
> 스키마 검증은 zod 4, 추가 상태 관리는 zustand persist.

---

## 목차

1. [한눈에 보는 훅 맵](#1-한눈에-보는-훅-맵)
2. [빠른 실행](#2-빠른-실행)
3. [폼 데이터 모델](#3-폼-데이터-모델)
4. [핵심 훅](#4-핵심-훅)
   - 4.1 [`useForm` — 루트 인스턴스](#41-useform--루트-인스턴스)
   - 4.2 [`FormProvider` + `useFormContext` — prop drilling 없는 공유](#42-formprovider--useformcontext--prop-drilling-없는-공유)
   - 4.3 [`useController` — 재사용 가능한 컨트롤된 컴포넌트](#43-usecontroller--재사용-가능한-컨트롤된-컴포넌트)
   - 4.4 [`Controller` — 인라인 컨트롤](#44-controller--인라인-컨트롤)
   - 4.5 [`useFieldArray` — 동적 리스트](#45-usefieldarray--동적-리스트)
   - 4.6 [`useWatch` — 효율적 구독](#46-usewatch--효율적-구독)
5. [`field` 와 `fieldState` — 컨트롤러의 두 출력](#5-field-와-fieldstate--컨트롤러의-두-출력)
6. [폼 메서드들](#6-폼-메서드들)
   - 6.1 [`handleSubmit`](#61-handlesubmit)
   - 6.2 [`trigger` — 부분 검증](#62-trigger--부분-검증)
   - 6.3 [`watch` / `getValues`](#63-watch--getvalues)
   - 6.4 [`reset`](#64-reset)
7. [resolver 와 zod 통합](#7-resolver-와-zod-통합)
8. [`mode` — 검증 시점 정책](#8-mode--검증-시점-정책)
9. [타입 도구 — `FieldPath`](#9-타입-도구--fieldpath)
10. [실전 패턴](#10-실전-패턴)
    - 10.1 [멀티 스텝 부분 검증](#101-멀티-스텝-부분-검증)
    - 10.2 [외부 상태(zustand)와 동기화](#102-외부-상태zustand와-동기화)
    - 10.3 [`Controller` vs `useController` — 언제 어떤 것을?](#103-controller-vs-usecontroller--언제-어떤-것을)
    - 10.4 [`watch` vs `useWatch` — 어디서 무엇을?](#104-watch-vs-usewatch--어디서-무엇을)
11. [자주 묻는 질문](#11-자주-묻는-질문)
12. [더 읽을거리](#12-더-읽을거리)

---

## 1. 한눈에 보는 훅 맵

| 훅 / API           | 어디서 호출하나                                                                          | 어떤 책임을 가지나                                                              |
| ------------------ | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `useForm`          | 폼의 **루트 컴포넌트** 1곳                                                               | 폼 인스턴스 생성. `defaultValues`, `resolver`, `mode` 설정.                     |
| `FormProvider`     | `useForm` 결과를 자식 트리에 전달                                                        | `useFormContext` 가 인스턴스를 꺼낼 수 있게 컨텍스트 제공.                      |
| `useFormContext`   | `FormProvider` 하위의 임의 컴포넌트                                                      | prop drilling 없이 `control`, `watch`, `trigger`, `handleSubmit` 등을 꺼냄.     |
| `useController`    | **재사용 가능한 컨트롤된 컴포넌트** 내부                                                 | antd 같은 UI 라이브러리 컴포넌트를 RHF 와 묶는 빌딩 블록.                       |
| `Controller`       | JSX 중간에 **인라인 으로** 잠깐 필드 하나만 연결할 때                                    | `useController` 의 컴포넌트 버전. `render` prop 으로 UI 를 결정.                |
| `useFieldArray`    | 동적 리스트 필드를 가진 컴포넌트                                                         | 배열 필드의 `append`, `remove`, `move` 등을 제공. 각 row 의 `key` 도 안정 부여. |
| `useWatch`         | **렌더링 비용이 큰** 컴포넌트, 또는 폼 메서드가 필요 없는 구독자                          | 특정 필드(들)만 구독. `useFormContext().watch()` 보다 리렌더 범위가 좁음.       |

| 부가 개념          | 설명                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------ |
| `field`            | `useController`/`Controller` 가 주는 객체. `{ ref, name, value, onChange, onBlur }`.       |
| `fieldState`       | 같은 위치에서 주는 상태 객체. `{ error, invalid, isDirty, isTouched }`.                    |
| `resolver`         | 검증 어댑터. 이 레포에서는 `zodResolver(registrationSchema)`.                              |
| `mode`             | 검증을 언제 트리거할지. 이 레포는 `'onBlur'`.                                              |
| `FieldPath<T>`     | `T` 의 도달 가능한 모든 필드 경로(예: `"examples.0.title"`)를 안전하게 표현하는 타입.       |

---

## 2. 빠른 실행

```bash
pnpm install
pnpm dev
```

브라우저로 `http://localhost:5173` 을 열어 5단계 폼을 직접 클릭해 보세요.
새로고침해도 입력이 살아 있다면 zustand persist 가 작동 중이라는 뜻입니다.

---

## 3. 폼 데이터 모델

핵심 진입점은 [src/features/registration/schema.ts](src/features/registration/schema.ts) 입니다.
여기에 `zod` 스키마로 폼의 모든 필드와 제약을 한 곳에 모아 두었습니다.

```ts
// schema.ts (발췌)
export const registrationSchema = z.object({
  type: z.enum(['agent', 'skill']),
  name: z.string().min(2).max(40),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  // ...
  examples: z
    .array(z.object({ title: z.string().min(1), body: z.string().min(1) }))
    .min(1),
  // ...
  agreeTerms: z.literal(true),
})

export type RegistrationFormValues = z.infer<typeof registrationSchema>
```

`z.infer<typeof registrationSchema>` 로 타입을 뽑아내, 폼 전체에서
`RegistrationFormValues` 라는 **하나의 타입**만 흘려 보냅니다. 이렇게 하면
스키마와 타입이 항상 일치합니다.

추가로 같은 파일에 멀티 스텝 검증을 위한 **단계별 필드 이름 맵**을 둡니다:

```ts
export const stepFieldMap: Record<number, StepFieldName[]> = {
  0: ['type', 'name', 'slug', 'category', 'tagline', 'icon'],
  1: ['description', 'triggerKeywords', 'examples', 'voiceTriggers'],
  2: ['allowedTools', 'model', 'permissionScope', 'maxContextTokens'],
  3: ['visibility', 'license', 'authorEmail', 'agreeTerms'],
  4: [],
}
```

이 맵은 뒤에 나오는 [`trigger`](#62-trigger--부분-검증) 와 짝을 이룹니다.

---

## 4. 핵심 훅

### 4.1 `useForm` — 루트 인스턴스

[src/features/registration/RegistrationForm.tsx](src/features/registration/RegistrationForm.tsx)
에서 폼의 **유일한** `useForm` 호출이 일어납니다.

```tsx
const methods = useForm<RegistrationFormValues>({
  resolver: zodResolver(registrationSchema),
  defaultValues: initialSnapshot as ...,
  mode: 'onBlur',
})
```

#### 기억할 점

- `useForm` 은 **컴포넌트당 한 번**만 호출합니다. 같은 폼을 위해 두 번 호출하면 두 개의
  서로 다른 인스턴스가 생기고 상태가 분리됩니다.
- 제네릭 인자(`<RegistrationFormValues>`)로 폼의 타입을 못 박아 두면 이후 모든
  훅(`useFormContext`, `useController`, `useWatch`)이 자동으로 타입 추론을 받습니다.
- `defaultValues` 는 폼이 비제어가 되지 않도록 **모든 필드의 초기값**을 미리 채워 주는
  편이 안전합니다. 이 레포에서는 `DEFAULT_VALUES` 상수에 둡니다
  ([schema.ts](src/features/registration/schema.ts) 참조).
- `mode` 는 검증을 언제 돌릴지 결정합니다. [8장](#8-mode--검증-시점-정책) 참고.

#### `methods` 객체의 핵심 속성

```ts
methods.control       // useController / Controller / useFieldArray 에 전달
methods.register      // (이 레포에서는 사용 안 함, Controller 패턴이라)
methods.handleSubmit  // 제출 시 검증 → onValid/onInvalid 호출
methods.trigger       // 명시적으로 검증을 돌림
methods.watch         // 값 구독 (전체/특정 필드)
methods.getValues     // 한 번 읽기 (구독 안 함)
methods.setValue      // 값 외부에서 변경
methods.reset         // 초기화 또는 새로운 값으로 리셋
methods.formState     // { errors, isSubmitting, isDirty, ... }
```

이 레포에서는 `register` 를 쓰지 않습니다. antd 같은 **컨트롤된 UI 컴포넌트**에는
`register` 의 ref 기반 비제어 방식보다 **Controller 패턴(`useController`/`Controller`)**
이 잘 맞기 때문입니다.

---

### 4.2 `FormProvider` + `useFormContext` — prop drilling 없는 공유

`useForm` 이 만든 `methods` 객체를 자식 트리 어디서든 꺼내 쓰려면 React 컨텍스트가
필요합니다. RHF 는 이를 위해 `FormProvider` 와 `useFormContext` 한 쌍을 제공합니다.

```tsx
// RegistrationForm.tsx
return (
  <FormProvider {...methods}>
    {/* 이 안의 어느 깊이에서도 useFormContext() 가 동작 */}
    <StepIndicator />
    <StepBody step={currentStep} />
    <StepNavigator />
    <FormPersistBridge />
  </FormProvider>
)
```

자식 컴포넌트에서는:

```tsx
// steps/BasicInfoStep.tsx
const { watch } = useFormContext<RegistrationFormValues>()
const type = watch('type')
```

```tsx
// StepNavigator.tsx
const { trigger, handleSubmit } = useFormContext<RegistrationFormValues>()
```

#### 왜 굳이 컨텍스트인가

`control` 을 모든 컴포넌트에 prop 으로 내려보내는 것이 가능하긴 합니다. 하지만:

- 깊은 트리에서 prop drilling 이 늘어납니다.
- 재사용 컴포넌트(예: `ControlledInput`)가 호출되는 모든 곳에서 부모가
  `control={control}` 을 잊지 않고 전달해야 합니다.
- 스텝/패널/탭처럼 다양한 위치에서 같은 폼을 다뤄야 할 때 구조가 복잡해집니다.

`FormProvider` 를 쓰면 **컨텍스트 한 번 설치** 로 끝나고, 모든 `Controlled*` 컴포넌트는
자동으로 `useController()` 가 호출 시점에 컨텍스트를 찾아 씁니다.

#### 주의

- `useFormContext` 는 반드시 `FormProvider` 의 자손에서만 호출해야 합니다. 밖에서 호출하면
  `null` 이 반환되고, 그 위에서 메서드를 호출하면 런타임 에러가 납니다.
- 한 트리에 두 폼이 있다면 `FormProvider` 가 두 번 등장하고 가까운 쪽이 우선합니다.
  보통은 하나의 폼만 두는 게 안전합니다.

---

### 4.3 `useController` — 재사용 가능한 컨트롤된 컴포넌트

`useController` 는 "특정 필드 하나를 RHF 에 연결하는 hook" 입니다.
이 레포에서는 antd 의 모든 입력 컴포넌트를 한 번씩 `useController` 로 래핑하여
**Controlled 빌딩 블록**을 만듭니다. [controls/](src/features/registration/controls)
디렉터리의 9개 파일이 모두 같은 패턴입니다.

```tsx
// controls/ControlledInput.tsx
export const ControlledInput = ({ name, label, placeholder, help, required }: Props) => {
  const { field, fieldState } = useController<RegistrationFormValues>({ name })

  return (
    <FieldShell label={label} error={fieldState.error?.message} required={required} help={help}>
      <Input
        id={name}
        ref={field.ref}
        name={field.name}
        value={(field.value as string | undefined) ?? ''}
        onChange={(e) => field.onChange(e.target.value)}
        onBlur={field.onBlur}
        status={fieldState.error ? 'error' : undefined}
      />
    </FieldShell>
  )
}
```

#### 빌딩 블록 패턴의 장점

- 사용처에서는 한 줄로 끝납니다: `<ControlledInput name="name" label="이름" required />`.
  부모는 `control` 도 `value` 도 `onChange` 도 신경 쓰지 않습니다.
- 라벨·에러·도움말의 **시각 규약**이 한 곳(`FieldShell`)에 모입니다. 새 필드 타입을 추가할
  때마다 같은 규약을 다시 그릴 필요가 없습니다.
- antd 컴포넌트별 어댑팅 코드(예: `onChange={e => field.onChange(e.target.value)}`,
  `Checkbox.Group` 의 `(values) => field.onChange(values)`)가 각 컨트롤 파일 안으로
  격리됩니다.

#### `useController` 인자

```ts
useController({
  name,                    // 필드 경로 — FieldPath<T> 로 타입 안전
  control,                 // 명시 가능, 생략하면 useFormContext 에서 자동 획득
  defaultValue,            // 이 필드 단위 기본값 (선언적 위치 권장)
  rules,                   // resolver 안 쓸 때 인라인 검증 규칙
  shouldUnregister,        // 언마운트 시 값 제거 여부
})
```

이 레포에서는 검증을 zodResolver 에 일임하므로 `rules` 는 쓰지 않습니다.

#### React 19 + `eslint-plugin-react-hooks` v7 의 false positive

`field.ref`, `field.value`, `field.onChange` 등에서 `react-hooks/refs` 규칙이
**잘못된 경고**를 띄울 수 있습니다. `field.ref` 는 React 의 `useRef` 객체가 아니라
RHF 가 내려 주는 **콜백 ref 함수** 인데, 정적 분석이 이름만 보고 오해하는 것입니다.
이 레포는 영향받는 컨트롤 파일 상단에 다음 주석을 두어 비활성화합니다:

```ts
/* eslint-disable react-hooks/refs -- react-hook-form 의 field.ref 는 콜백 ref 로,
   useRef 객체가 아닌 RHF 의 등록용 함수임. */
```

---

### 4.4 `Controller` — 인라인 컨트롤

`Controller` 는 `useController` 와 **본질적으로 같은 일**을 하지만, hook 대신
**컴포넌트** 형태로 노출됩니다. 사용 위치는 한 가지 패턴이 가장 자연스럽습니다:

> 재사용할 만큼은 아닌, **일회성 인라인 필드** 를 그 자리에서 즉시 컨트롤할 때.

이 레포에서는 `useFieldArray` 의 row 내부가 가장 좋은 예입니다.

```tsx
// steps/DescriptionStep.tsx (발췌)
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
    {/* ... */}
  </FieldArrayRow>
))}
```

#### `Controller` vs `useController` 정리

- 같은 능력. 같은 `field`/`fieldState` 를 줍니다.
- `useController` 는 **별도 컴포넌트 안**에서 호출해야 합니다(훅 규칙).
- `Controller` 는 **JSX 안에 곧바로** 둘 수 있습니다. 동적으로 생성되는 row 안에서 잠깐
  쓸 때 편합니다.
- 코드 스타일/팀 컨벤션 문제. 이 레포에서는 **재사용 컴포넌트는 `useController`**,
  **인라인은 `Controller`** 로 의도적으로 양쪽을 시연합니다.

---

### 4.5 `useFieldArray` — 동적 리스트

[DescriptionStep.tsx](src/features/registration/steps/DescriptionStep.tsx) 에서
"사용 예시(`examples`)" 와 "음성 트리거(`voiceTriggers`)" 두 배열 필드를
`useFieldArray` 로 관리합니다.

```tsx
const { control } = useFormContext<RegistrationFormValues>()
const examples = useFieldArray({ control, name: 'examples' })
const voiceTriggers = useFieldArray({ control, name: 'voiceTriggers' })
```

#### 반환되는 메서드

```ts
examples.fields    // 렌더링용 배열. 각 원소는 { id, ...실제값 }.
examples.append(value)
examples.prepend(value)
examples.insert(index, value)
examples.remove(index)
examples.move(from, to)
examples.swap(a, b)
examples.update(index, value)
examples.replace(values)
```

#### `field.id` 는 왜 필요한가

```tsx
examples.fields.map((row) => (
  <FieldArrayRow key={row.id}>...</FieldArrayRow>
))
```

배열 row 의 `key` 는 반드시 **`row.id`** 여야 합니다. 배열 인덱스를 key 로 쓰면
`remove`/`move` 후 React 가 컴포넌트 인스턴스를 잘못 매칭하여 입력값이 엉뚱한 row 로
이동하는 버그가 생깁니다. `row.id` 는 RHF 가 row 추가 시 안정적으로 부여한 UUID 입니다.

#### `name` 의 정적 타입

`name={\`examples.${idx}.title\`}` 같은 동적 경로도 RHF 가 타입을 추론합니다.
`FieldPath<RegistrationFormValues>` 가 `"examples.0.title"`, `"examples.1.body"` 같은
경로를 모두 표현하기 때문입니다.

---

### 4.6 `useWatch` — 효율적 구독

`useWatch` 는 "이 컴포넌트는 폼 메서드는 필요 없고, 특정 값(들)만 구독하면 된다" 는
경우를 위한 hook 입니다.

이 레포에서는 [FormPersistBridge.tsx](src/features/registration/FormPersistBridge.tsx)
에서 사용합니다:

```tsx
export const FormPersistBridge = () => {
  const { control } = useFormContext<RegistrationFormValues>()
  const values = useWatch({ control })          // 전체 값을 구독
  const setSnapshot = useRegistrationStore((s) => s.setSnapshot)

  useEffect(() => {
    setSnapshot(values as ...)                  // 변경될 때마다 zustand 에 반영
  }, [values, setSnapshot])

  return null                                   // 렌더링하지 않는 effect-only 컴포넌트
}
```

#### `useWatch` vs `methods.watch()`

| 항목                  | `methods.watch()` (또는 `useFormContext().watch()`) | `useWatch({ control, name })`                  |
| --------------------- | --------------------------------------------------- | ---------------------------------------------- |
| 호출 위치             | 폼 메서드를 이미 들고 있는 컴포넌트                 | 메서드는 필요 없고 값만 구독하면 되는 곳       |
| 리렌더 범위           | 해당 컴포넌트 전체                                  | 일반적으로 동일하지만 의도가 명확함            |
| 자식에게 격리         | 안 됨                                               | **됨** — 무거운 부모를 리렌더시키지 않을 수 있음 |
| 컨텍스트 의존         | `watch` 자체는 `methods` 객체로부터 옴              | `control` 만 받으면 컨텍스트 없이도 동작       |

큰 폼에서 "값 표시" 만 하는 컴포넌트(미리보기 카드, 카운터 등)를 분리해
`useWatch` 로 묶으면, 부모 폼 컴포넌트가 매 키입력마다 리렌더되는 일을 피할 수 있습니다.

---

## 5. `field` 와 `fieldState` — 컨트롤러의 두 출력

`useController`/`Controller` 가 호출하는 측에 건네는 두 객체입니다.

### `field`

```ts
{
  name: string                       // 필드 경로 (예: "examples.0.title")
  value: any                         // 현재 값
  onChange: (value: any) => void     // 새 값 통지
  onBlur: () => void                 // 블러 통지 (touched 마킹·onBlur 모드 트리거)
  ref: RefCallback                   // 입력 DOM 에 부착 (focus shouldFocus 지원)
  disabled?: boolean                 // 폼/필드 단위로 disabled 가 지정된 경우 반영
}
```

UI 컴포넌트의 `value`/`onChange`/`onBlur` 에 그대로 흘려 보내면 끝입니다.
spread 패턴(`<Input {...field} />`)도 가능하지만, antd 처럼 일부 prop 의 타입을
조정해야 할 때(예: `e.target.value` 추출, `null` ↔ `undefined` 변환)는
**명시적으로 풀어 쓰는 편이 안전**합니다. 이 레포는 명시적 패턴을 따릅니다.

### `fieldState`

```ts
{
  invalid: boolean
  isDirty: boolean        // 사용자가 한 번이라도 값을 바꿨는가
  isTouched: boolean      // 한 번이라도 포커스 → 블러 했는가
  error?: FieldError      // 검증 실패 시 메시지 등
}
```

이 레포에서는 주로 `error.message` 를 [FieldShell](src/features/registration/controls/FieldShell.tsx)
의 빨간 텍스트로, `error` 의 존재 여부를 antd `status="error"` 로 노출합니다.

---

## 6. 폼 메서드들

### 6.1 `handleSubmit`

[StepNavigator.tsx](src/features/registration/StepNavigator.tsx) 의 마지막 단계에서
호출합니다.

```ts
const onSubmit = handleSubmit(
  (values) => {
    console.log('[Registration] submitted →', values)
    message.success('등록 신청이 접수되었습니다')
    reset()
  },
  () => {
    message.error('아직 채워지지 않은 필수 항목이 있습니다')
  },
)
```

#### 기억할 점

- 첫 번째 인자가 **valid 콜백**, 두 번째가 **invalid 콜백**. invalid 도 받아두면
  사용자에게 안내 메시지를 띄울 수 있습니다.
- `handleSubmit(fn)` 자체는 함수를 반환합니다. 그 함수를 `onClick`/`onSubmit` 에 연결하세요.
- `<form onSubmit={handleSubmit(...)}>` 패턴이 표준이지만, 이 레포처럼 폼 태그를 쓰지 않고
  버튼 onClick 으로 직접 호출해도 동일하게 작동합니다.

### 6.2 `trigger` — 부분 검증

멀티 스텝 폼의 핵심입니다. 사용자가 "다음" 버튼을 눌렀을 때, **현재 단계 필드만**
검증하고 싶지 그 외의 필드 에러까지 한꺼번에 띄우고 싶지는 않습니다.

```ts
// StepNavigator.tsx
const fields = stepFieldMap[currentStep]
const ok = await trigger(fields, { shouldFocus: true })
if (ok) next()
```

`trigger(fields)` 는 인자로 받은 필드들만 검증을 돌리고 boolean 으로 결과를 반환합니다.
`shouldFocus: true` 를 주면 실패한 첫 필드로 자동 포커스됩니다. 이 동작이 가능한 이유가
바로 `field.ref` 를 입력 DOM 에 부착해 두었기 때문입니다.

`trigger` 의 형태:

```ts
trigger()                       // 전체 검증
trigger('name')                 // 특정 필드 하나
trigger(['name', 'slug'])       // 여러 필드
trigger(undefined, { shouldFocus: true })
```

#### 한 곳에서 관리되는 단계 정의

검증할 필드 이름은 [schema.ts](src/features/registration/schema.ts) 의 `stepFieldMap`
에 있고, `StepNavigator` 가 단계 번호로 그 맵을 조회합니다. 즉 **단계의 정의**가
스키마와 같은 파일에 있어 한 곳만 고치면 됩니다.

### 6.3 `watch` / `getValues`

```ts
const { watch, getValues } = useFormContext<RegistrationFormValues>()

watch('type')               // 'type' 필드 값을 구독 → 변경 시 리렌더
watch(['type', 'name'])     // 여러 필드 동시 구독
watch()                     // 전체 폼 값 구독

getValues('type')           // 1회 읽기 — 구독 없음, 리렌더 트리거 안 함
getValues()                 // 전체 값 1회 읽기
```

이 레포에서:

- [BasicInfoStep](src/features/registration/steps/BasicInfoStep.tsx) 은 `watch('type')`
  으로 라디오 선택이 바뀔 때 헤더 텍스트가 즉시 바뀌게 합니다.
- [PermissionsStep](src/features/registration/steps/PermissionsStep.tsx) 은
  `watch('permissionScope')` 로 권한 설명 문구를 동적으로 바꿉니다.
- [PreviewStep](src/features/registration/steps/PreviewStep.tsx) 은 `watch()` 로
  전체 값을 통째로 받아 미리보기 카드에 그립니다.

#### `watch` vs `useWatch`

보통 `watch` 가 간단합니다. 하지만 큰 폼이고 부모가 자주 리렌더되면 곤란하다면,
구독을 자식 컴포넌트로 격리하는 `useWatch` 가 낫습니다. 자세한 비교는
[10.4](#104-watch-vs-usewatch--어디서-무엇을) 를 보세요.

### 6.4 `reset`

이 레포에서는 제출 성공 후 폼을 초기화할 때 사용합니다 (간접적으로 zustand 의
`reset()` 으로 처리). 직접 호출 패턴:

```ts
reset()                            // defaultValues 로 초기화
reset({ name: '새값' })            // 특정 값으로 초기화
reset(undefined, { keepDirty: true })   // 옵션 — 더티 상태 유지 등
```

---

## 7. resolver 와 zod 통합

RHF 는 검증 어댑터(`resolver`) 인터페이스만 제공하고, 실제 스키마는 외부 라이브러리에
맡깁니다. 이 레포는 `@hookform/resolvers/zod` 를 통해 zod 스키마를 연결합니다.

```tsx
// RegistrationForm.tsx
const methods = useForm<RegistrationFormValues>({
  resolver: zodResolver(registrationSchema),
  // ...
})
```

zod 의 장점:

- **스키마와 타입이 한 곳**. `z.infer<typeof schema>` 로 자동 타입화.
- 에러 메시지에 한국어 메시지를 그대로 적을 수 있고, 자식 객체·배열에도 자연스럽게
  내려갑니다. 예: `examples[0].title` 의 에러도 그대로 `fieldState.error.message` 로 옵니다.
- `z.literal(true)` 처럼 "체크된 약관" 같은 도메인 제약을 타입 수준에서 표현 가능.

> 다른 어댑터: `yupResolver`, `joiResolver`, `valibotResolver`, `ajvResolver`,
> `arktypeResolver` 등 모두 같은 패턴입니다. RHF 입장에서는 어댑터 함수만 갈아 끼우면 됩니다.

---

## 8. `mode` — 검증 시점 정책

`useForm({ mode })` 는 검증을 **언제** 돌릴지 결정합니다.

| mode             | 검증 트리거                                                                |
| ---------------- | -------------------------------------------------------------------------- |
| `'onSubmit'` (기본) | 제출 시에만 검증. 가장 조용함.                                          |
| `'onBlur'`       | 필드 블러 시 검증. 사용자가 다음 필드로 넘어갈 때 에러를 보여줌. **이 레포의 선택**. |
| `'onChange'`     | 매 키입력마다 검증. 가장 빨리 피드백, 리렌더 비용도 큼.                    |
| `'onTouched'`    | 처음 한 번 블러 → 그 이후 onChange. 첫 시도 전엔 조용함.                   |
| `'all'`          | blur + change 모두.                                                         |

`onBlur` 가 멀티 스텝 폼에서 좋은 균형인 이유:

- 입력 중에는 사용자를 방해하지 않습니다.
- 필드를 떠나는 순간 즉시 피드백을 줍니다.
- "다음" 버튼을 누를 때 `trigger` 가 한 번 더 돌아 누락된 필드를 마무리합니다.

부수 옵션:

- `reValidateMode` — 첫 검증 실패 이후 **재검증** 시점. 기본 `'onChange'`.
- `criteriaMode` — 한 필드에 여러 에러가 있을 때 첫 번째만 vs 전부.
- `shouldFocusError` — 검증 실패 시 첫 에러 필드로 자동 포커스 (기본 true).

---

## 9. 타입 도구 — `FieldPath`

```ts
import { type FieldPath } from 'react-hook-form'

type Props = {
  name: FieldPath<RegistrationFormValues>   // "name" | "slug" | "examples.0.title" | ...
}
```

`FieldPath<T>` 는 `T` 안의 **모든 도달 가능한 경로**를 union 타입으로 만들어 줍니다.
이 레포에서는 모든 `Controlled*` 컴포넌트가 `name: FieldPath<RegistrationFormValues>` 를
받기 때문에:

- `<ControlledInput name="namee" />` → 컴파일 에러 (`namee` 는 경로에 없음).
- `<ControlledInput name="examples.0.title" />` → OK.
- `<ControlledInput name="examples" />` → 정확히 말하면 `string` 이 아니라 배열이므로
  타입은 OK 하지만 `Input` 에 넣는 건 의미가 없습니다(런타임 실수).

타입 안전 덕분에 **필드 이름 오타**가 가장 흔한 폼 버그 1순위에서 빠집니다.

---

## 10. 실전 패턴

### 10.1 멀티 스텝 부분 검증

3단계 조합으로 끝납니다:

1. zod 로 **전체 스키마** 하나 (단계 분리 X).
2. 단계 → 필드 이름 배열 매핑 한 개 (`stepFieldMap`).
3. "다음" 버튼에서 `await trigger(stepFieldMap[currentStep], { shouldFocus: true })`.

```ts
const onNext = async () => {
  const fields = stepFieldMap[currentStep]
  const ok = await trigger(fields, { shouldFocus: true })
  if (ok) next()
  else message.warning('입력값을 확인해 주세요')
}
```

이 방식의 좋은 점은 **스키마와 검증 트리거가 동기화**된다는 것입니다. 새 필드를 추가하면
스키마와 `stepFieldMap` 두 곳만 고치면 됩니다.

### 10.2 외부 상태(zustand)와 동기화

새로고침에도 입력값을 보존하려면 RHF 의 메모리 상태를 외부 저장소와 연결해야 합니다.
이 레포는 **단방향 효과 컴포넌트** 패턴을 씁니다:

```tsx
// FormPersistBridge.tsx
const values = useWatch({ control })
useEffect(() => {
  setSnapshot(values as ...)
}, [values, setSnapshot])
return null
```

그리고 폼이 처음 마운트될 때는 zustand 에서 스냅샷을 읽어 `defaultValues` 로 넣어 줍니다:

```tsx
// RegistrationForm.tsx
const initialSnapshot = useRegistrationStore.getState().formSnapshot
const methods = useForm({
  defaultValues: initialSnapshot as ...,
  // ...
})
```

#### 왜 `getState()` 로 1회 읽나

`useRegistrationStore((s) => s.formSnapshot)` 같은 hook 형태로 구독하면, **스냅샷이
바뀔 때마다 useForm 의 컴포넌트가 리렌더**되고, 새 `defaultValues` 가 들어오는 듯
보이지만 RHF 는 `defaultValues` 의 동적 변화를 자동으로 반영하지 않습니다(`reset()` 을
명시적으로 호출해야 함). 초기값만 1회 읽어 폼을 부팅하고, 이후 동기화는
`FormPersistBridge` 한 방향으로 흐르게 하는 것이 더 단순하고 안정적입니다.

### 10.3 `Controller` vs `useController` — 언제 어떤 것을?

| 상황                                                  | 추천                                                     |
| ----------------------------------------------------- | -------------------------------------------------------- |
| 같은 입력 패턴을 폼 여러 곳/여러 폼에서 쓸 것이다     | `useController` 로 감싼 재사용 컴포넌트                  |
| 한 곳에서 한 번만 쓰는 인라인 필드                    | `Controller` 인라인                                      |
| `useFieldArray` 안의 row 입력                         | `Controller` 가 자연스러움 (이 레포의 선택)              |
| antd 의 컴포넌트에 어댑팅 코드를 격리하고 싶다        | `useController` (어댑팅을 한 파일에 가둘 수 있음)        |

규칙: 본질은 같다. 코드 위치가 결정한다.

### 10.4 `watch` vs `useWatch` — 어디서 무엇을?

| 상황                                                                     | 추천      |
| ------------------------------------------------------------------------ | --------- |
| 부모 컴포넌트가 이미 `useFormContext` 로 메서드를 가지고 있고, 값도 좀 보고 싶다 | `watch`   |
| 값만 보고 폼 메서드는 필요 없는 자식 컴포넌트 (미리보기 카드, 카운터)    | `useWatch` |
| 부모 리렌더가 무거워서 값 변경을 자식으로 격리하고 싶다                  | `useWatch` |
| 폼 값을 외부 저장소로 흘려보내는 효과 컴포넌트                          | `useWatch` (이 레포의 `FormPersistBridge`) |

---

## 11. 자주 묻는 질문

### Q. `Controlled*` 안에서 `useFormContext` 도 같이 호출해야 하나요?

아니요. `useController` 는 인자로 `control` 을 받지 않으면 **자동으로 컨텍스트에서
가져옵니다**. `FormProvider` 안에 있는 한 신경 쓸 일이 없습니다.

### Q. `register` 와 `Controller`/`useController` 의 차이는?

- `register` 는 **비제어** 패턴입니다. ref 기반으로 DOM input 에 직접 붙여, 라이브러리가
  값/변경을 가로채는 방식.
- `Controller`/`useController` 는 **제어** 패턴입니다. `value`/`onChange` 를 명시적으로
  컴포넌트에 흘려 넣어, 자체 상태를 가진 UI 라이브러리(antd, MUI, react-select 등)와 잘
  맞습니다.

native `<input>` 만 쓰는 단순 폼이라면 `register` 가 더 짧지만, 이 레포처럼 antd 를 쓰면
Controller 패턴이 표준입니다.

### Q. `defaultValues` 를 도중에 바꾸면 폼에 반영되나요?

기본적으로 **반영되지 않습니다**. 동적으로 값을 갈아 끼우려면 `methods.reset(newValues)`
를 명시적으로 호출하세요. 이 레포는 그 한계를 피하기 위해 초기 1회만
`useRegistrationStore.getState()` 로 스냅샷을 읽습니다.

### Q. `formState` 의 값들이 갱신되지 않아요.

`formState` 는 **proxy 기반 구독** 입니다. 실제 사용한 속성만 구독에 등록됩니다.
즉 `const { formState } = useFormContext()` 후 `formState.isDirty` 에 접근해야
isDirty 변경 시 리렌더됩니다. 객체를 구조 분해 없이 들고만 있으면 갱신되지 않는 점을
주의하세요.

### Q. 큰 폼에서 리렌더가 너무 잦아요.

- 값 표시만 하는 컴포넌트를 분리해 `useWatch` 로 구독.
- `Controlled*` 컴포넌트를 잘 쪼개 두면 한 필드 변경이 그 필드의 컴포넌트만 리렌더되도록
  RHF 가 알아서 격리합니다.
- 정말 무거우면 `mode` 를 `'onBlur'`/`'onSubmit'` 으로.

### Q. zod 와 한국어 에러 메시지를 같이 쓰려면?

스키마에서 직접 적습니다:

```ts
z.string().min(2, '이름은 2자 이상이어야 합니다')
z.literal(true, { error: '약관에 동의해야 등록할 수 있습니다' })
```

이 메시지가 `fieldState.error.message` 로 그대로 전달됩니다. 글로벌 한국어 로케일을 깔고
싶다면 `zod-i18n` 등 별도 패키지를 쓰는 선택지도 있습니다.

---

## 12. 더 읽을거리

- 공식 문서 — https://react-hook-form.com/
- API 레퍼런스 — https://react-hook-form.com/docs
- `@hookform/resolvers` — https://github.com/react-hook-form/resolvers
- zod — https://zod.dev/
- antd 컴포넌트 — https://ant.design/components/overview

---

## 부록: 이 레포의 파일 → RHF API 매핑

| 파일                                                                                       | 사용한 RHF API                                                  |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------- |
| [RegistrationForm.tsx](src/features/registration/RegistrationForm.tsx)                     | `useForm`, `FormProvider`                                       |
| [StepNavigator.tsx](src/features/registration/StepNavigator.tsx)                           | `useFormContext`, `trigger`, `handleSubmit`                     |
| [FormPersistBridge.tsx](src/features/registration/FormPersistBridge.tsx)                   | `useFormContext`, `useWatch`                                    |
| [steps/BasicInfoStep.tsx](src/features/registration/steps/BasicInfoStep.tsx)               | `useFormContext`, `watch`                                       |
| [steps/DescriptionStep.tsx](src/features/registration/steps/DescriptionStep.tsx)           | `useFormContext`, `useFieldArray`, `Controller`                 |
| [steps/PermissionsStep.tsx](src/features/registration/steps/PermissionsStep.tsx)           | `useFormContext`, `watch`                                       |
| [steps/PublishingStep.tsx](src/features/registration/steps/PublishingStep.tsx)             | (간접) `useFormContext` 를 자식 `Controlled*` 가 사용           |
| [steps/PreviewStep.tsx](src/features/registration/steps/PreviewStep.tsx)                   | `useFormContext`, `watch`                                       |
| [controls/ControlledInput.tsx](src/features/registration/controls/ControlledInput.tsx)     | `useController`, `FieldPath`, `field`, `fieldState`             |
| [controls/ControlledTextArea.tsx](src/features/registration/controls/ControlledTextArea.tsx) | `useController`, `FieldPath`                                  |
| [controls/ControlledSelect.tsx](src/features/registration/controls/ControlledSelect.tsx)   | `useController`, `FieldPath`                                    |
| [controls/ControlledTagsSelect.tsx](src/features/registration/controls/ControlledTagsSelect.tsx) | `useController`, `FieldPath`                              |
| [controls/ControlledRadioGroup.tsx](src/features/registration/controls/ControlledRadioGroup.tsx) | `useController`, `FieldPath`                              |
| [controls/ControlledCheckboxGroup.tsx](src/features/registration/controls/ControlledCheckboxGroup.tsx) | `useController`, `FieldPath`                          |
| [controls/ControlledCheckbox.tsx](src/features/registration/controls/ControlledCheckbox.tsx) | `useController`, `FieldPath`                                  |
| [controls/ControlledInputNumber.tsx](src/features/registration/controls/ControlledInputNumber.tsx) | `useController`, `FieldPath`                              |
| [controls/ControlledUpload.tsx](src/features/registration/controls/ControlledUpload.tsx)   | `useController`, `FieldPath`                                    |
| [schema.ts](src/features/registration/schema.ts)                                           | zod 스키마, `stepFieldMap`, `DEFAULT_VALUES`                    |
