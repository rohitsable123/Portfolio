import React from 'react';
import { useWorldStore } from '../store/worldStore';

interface State {
  hasError: boolean;
}

export class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch() {
    useWorldStore.getState().setFallback2D(true);
  }

  render() {
    if (this.state.hasError) {
      return null; // Fallback2D renders automatically when fallback2D === true
    }
    return this.props.children;
  }
}
