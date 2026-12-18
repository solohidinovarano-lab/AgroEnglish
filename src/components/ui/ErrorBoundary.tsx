import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Copy, Home, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  scopeName?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  copied: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '', copied: false };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, errorMessage: error.message || 'Unexpected render error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error(`[ErrorBoundary:${this.props.scopeName ?? 'app'}]`, error, info.componentStack);
    }
  }

  private handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `AgroLingo Error (${this.props.scopeName ?? 'app'}): ${this.state.errorMessage}`
      );
      this.setState({ copied: true });
    } catch {
      // Clipboard may be restricted
    }
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        role="alert"
        className="mx-auto my-8 flex max-w-lg flex-col items-center rounded-3xl border border-rose-200 bg-white p-8 text-center shadow-sm dark:border-rose-900/50 dark:bg-slate-900"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-400">
          <AlertTriangle className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
          Something went wrong in this module
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Your saved progress is safe. You can reload this section or return home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, errorMessage: '', copied: false })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try again
          </button>
          <a
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Go home
          </a>
          <button
            type="button"
            onClick={this.handleCopy}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            {this.state.copied ? 'Copied' : 'Copy error details'}
          </button>
        </div>
      </div>
    );
  }
}
