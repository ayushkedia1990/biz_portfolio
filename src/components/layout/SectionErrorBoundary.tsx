import { Alert } from '@mui/material'
import { Component, type ErrorInfo, type PropsWithChildren, type ReactNode } from 'react'

type State = { hasError: boolean }

export class SectionErrorBoundary extends Component<PropsWithChildren, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('A page section failed to render.', error, errorInfo.componentStack)
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return <Alert severity="error">This section could not be displayed. Please reload the page.</Alert>
    }
    return this.props.children
  }
}
