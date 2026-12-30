import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Unexpected rendering error.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Console ErrorBoundary caught:', error, errorInfo);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-canvas text-text-primary flex items-center justify-center p-6">
          <div className="max-w-lg w-full border border-border-strong bg-surface p-6">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-signal mb-2">
              SYSTEM // RUNTIME FAULT
            </div>
            <h1 className="text-[22px] font-extrabold tracking-[-0.03em] mb-3">
              Inspection Console Encountered an Error
            </h1>
            <p className="font-mono text-[12px] text-text-secondary border border-border-subtle bg-rail p-3 mb-5">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="px-4 py-2 bg-ink text-text-inverse font-mono text-[11px] font-semibold uppercase tracking-[0.08em] border border-border-strong hover:bg-signal hover:border-signal transition-colors"
            >
              REINITIALIZE CONSOLE
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

