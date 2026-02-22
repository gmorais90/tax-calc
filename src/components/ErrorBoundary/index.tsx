import { Component, type ErrorInfo, type ReactNode } from 'react';
import { text } from '../../utils/const';
import { logger } from '../../utils/logger';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: null };
  }

  static getDerivedStateFromError(error: unknown): State {
    const message = error instanceof Error ? error.message : text.errorBoundary.fallbackMessage;
    return { hasError: true, message };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    logger.error('[ErrorBoundary]', error, info.componentStack);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div role="alert" className="text-center p-6">
          <p className="text-red-600 font-semibold text-lg">{text.errorBoundary.title}</p>
          {this.state.message && <p className="text-gray-500 text-sm mt-2">{this.state.message}</p>}
          <button
            onClick={() => this.setState({ hasError: false, message: null })}
            className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            {text.errorBoundary.retry}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
