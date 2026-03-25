import { useState } from 'react'
import ThemedButton from './components/ThemedButton'
import type { ThemeType } from './types'

function App() {
  const [theme, setTheme] = useState<ThemeType>('light')

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const appStyles: React.CSSProperties = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    backgroundColor: theme === 'light' ? '#fff' : '#16171d',
    transition: 'all 0.3s ease',
  }

  return (
    <div style={appStyles}>
      <ThemedButton theme={theme} onClick={toggleTheme}>
        Переключить тему (сейчас: {theme})
      </ThemedButton>
      <ThemedButton theme={theme}>
        Кнопка с темой
      </ThemedButton>
    </div>
  )
}

export default App
