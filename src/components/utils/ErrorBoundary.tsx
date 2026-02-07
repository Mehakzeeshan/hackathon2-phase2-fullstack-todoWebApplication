import React from 'react';

interface Props {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error }>;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback || DefaultFallback;
      return <FallbackComponent error={this.state.error!} />;
    }

    return this.props.children;
  }
}

const DefaultFallback: React.FC<{ error: Error }> = ({ error }) => (
  <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-800 shadow-sm">
    <h2 className="text-xl font-bold">Something went wrong</h2>
    <p className="mt-2">{error.message}</p>
    <button
      className="mt-4 rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
      onClick={() => window.location.reload()}
    >
      Reload Page
    </button>
  </div>
);

export default ErrorBoundary;