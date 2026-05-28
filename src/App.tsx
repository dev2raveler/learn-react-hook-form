import { ConfigProvider, App as AntdApp } from 'antd'
import { RegistrationForm } from './features/registration/RegistrationForm'
import { GlobalStyle } from './features/registration/styles/layout'
import { theme as appTheme } from './features/registration/styles/theme'

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: appTheme.color.primary,
          colorError: appTheme.color.danger,
          colorSuccess: appTheme.color.success,
          borderRadius: 8,
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Pretendard Variable', 'Helvetica Neue', Arial, 'Noto Sans KR', sans-serif",
        },
      }}
    >
      <AntdApp>
        <GlobalStyle />
        <RegistrationForm />
      </AntdApp>
    </ConfigProvider>
  )
}

export default App
