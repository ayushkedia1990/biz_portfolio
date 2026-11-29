import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/plus-jakarta-sans'
import { LazyMotion, domMax } from 'motion/react'
import App from './App'
import { AppThemeProvider } from './theme/AppThemeProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppThemeProvider>
      <LazyMotion features={domMax}>
        <App />
      </LazyMotion>
    </AppThemeProvider>
  </StrictMode>,
)
