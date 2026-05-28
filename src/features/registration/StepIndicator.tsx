import { Steps } from 'antd'
import { useRegistrationStore } from './store'
import { STEPS } from './schema'
import {
  Sidebar,
  SidebarTitle,
  SidebarLead,
  HookLegend,
} from './styles/layout'

export const StepIndicator = () => {
  const currentStep = useRegistrationStore((s) => s.currentStep)

  return (
    <Sidebar>
      <SidebarTitle>Agent / Skill 등록</SidebarTitle>
      <SidebarLead>
        Claude Code 마켓플레이스에 공개할 Agent 또는 Skill 을 등록합니다. 단계별로 입력 내용은 자동
        저장됩니다.
      </SidebarLead>

      <Steps
        direction="vertical"
        current={currentStep}
        size="small"
        items={STEPS.map((s) => ({ title: s.title, description: s.description }))}
      />

      <HookLegend>
        <strong>이 폼에서 사용된 훅</strong>
        <br />
        <code>useForm</code> · 루트 폼 인스턴스
        <br />
        <code>useFormContext</code> · 각 스텝의 watch/trigger
        <br />
        <code>useController</code> · 재사용 Controlled* 컴포넌트
        <br />
        <code>Controller</code> · useFieldArray row 인라인
        <br />
        <code>useFieldArray</code> · 예시·음성 트리거
      </HookLegend>
    </Sidebar>
  )
}
