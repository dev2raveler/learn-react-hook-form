import styled, { createGlobalStyle } from 'styled-components'
import { theme } from './theme'

export const GlobalStyle = createGlobalStyle`
  html, body, #root {
    background: ${theme.color.bg};
    color: ${theme.color.text};
    min-height: 100vh;
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Pretendard Variable',
      'Helvetica Neue', Arial, 'Noto Sans KR', sans-serif;
  }
`

export const Page = styled.div`
  min-height: 100vh;
  padding: ${theme.space.xxl} ${theme.space.lg};
  display: flex;
  justify-content: center;
`

export const Shell = styled.div`
  width: 100%;
  max-width: 1080px;
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: ${theme.space.xl};

  @media (max-width: 880px) {
    grid-template-columns: 1fr;
  }
`

export const Sidebar = styled.aside`
  position: sticky;
  top: ${theme.space.xl};
  align-self: start;
  background: ${theme.color.surface};
  border: 1px solid ${theme.color.border};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadow.card};
  padding: ${theme.space.lg};
`

export const SidebarTitle = styled.h1`
  margin: 0 0 ${theme.space.xs};
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.01em;
`

export const SidebarLead = styled.p`
  margin: 0 0 ${theme.space.lg};
  color: ${theme.color.textSubtle};
  font-size: 13px;
  line-height: 1.6;
`

export const MainCol = styled.main`
  display: flex;
  flex-direction: column;
  gap: ${theme.space.lg};
`

export const Card = styled.section`
  background: ${theme.color.surface};
  border: 1px solid ${theme.color.border};
  border-radius: ${theme.radius.lg};
  box-shadow: ${theme.shadow.card};
  padding: ${theme.space.xl};
`

export const CardHeader = styled.header`
  margin-bottom: ${theme.space.lg};
`

export const CardTitle = styled.h2`
  margin: 0 0 ${theme.space.xs};
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.01em;
`

export const CardSubtitle = styled.p`
  margin: 0;
  color: ${theme.color.textSubtle};
  font-size: 14px;
`

export const FieldStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.space.lg};
`

export const FieldRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.space.md};

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const FieldWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.space.xs};
`

export const FieldLabel = styled.label`
  font-size: 13px;
  font-weight: 600;
  color: ${theme.color.text};
`

export const FieldHelp = styled.span`
  font-size: 12px;
  color: ${theme.color.textSubtle};
`

export const FieldError = styled.span`
  font-size: 12px;
  color: ${theme.color.danger};
`

export const FieldArraySection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.space.sm};
  padding: ${theme.space.md};
  border: 1px dashed ${theme.color.borderStrong};
  border-radius: ${theme.radius.md};
`

export const FieldArrayTitle = styled.h3`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: ${theme.color.text};
`

export const FieldArrayRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr auto;
  gap: ${theme.space.sm};
  align-items: start;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const VoiceRow = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: ${theme.space.sm};
  align-items: start;
`

export const NavBar = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${theme.space.sm};
`

export const StepHint = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${theme.space.xs};
  font-size: 12px;
  color: ${theme.color.textSubtle};
  background: ${theme.color.chip};
  padding: 4px 10px;
  border-radius: 999px;
  width: fit-content;
`

export const PreviewGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.space.md};

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

export const HookLegend = styled.div`
  margin-top: ${theme.space.lg};
  padding: ${theme.space.md};
  background: ${theme.color.chip};
  border-radius: ${theme.radius.md};
  font-size: 12px;
  color: ${theme.color.textSubtle};
  line-height: 1.7;

  code {
    background: ${theme.color.surface};
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 11px;
    color: ${theme.color.primary};
  }
`
