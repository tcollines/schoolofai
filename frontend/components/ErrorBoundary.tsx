import React, { ErrorInfo, ReactNode } from 'react';
import { isChunkLoadError, reloadOnceForNewVersion } from '../src/lib/chunkReload';

interface Props {
    children?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
    /** the page is reloading to pick up a new release */
    updating: boolean;
}

class ErrorBoundary extends React.Component<Props, State> {
    public state: State;
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null, updating: false };
    }

    public static getDerivedStateFromError(error: Error): Partial<State> {
        return { hasError: true, error, errorInfo: null };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        // A file from an older release is missing: reload once to get the new version instead of showing an error.
        if (isChunkLoadError(error) && reloadOnceForNewVersion()) { this.setState({ errorInfo, updating: true }); return; }
        this.setState({ errorInfo });
    }

    public render() {
        if (this.state.hasError) {
            if (this.state.updating) {
                return (
                    <div className="flex flex-col items-center justify-center h-screen space-y-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-welile-purple"></div>
                        <p className="text-sm text-stone-600">Loading the latest version...</p>
                    </div>
                );
            }
            return (
                <div className="p-8 max-w-2xl mx-auto mt-10 bg-red-50 border border-red-200 rounded-[14px]">
                    <h1 className="text-2xl font-bold text-red-800 mb-2">Something went wrong.</h1>
                    <p className="text-red-800 mb-4">Please reload the page. If it happens again, go back to the home page and try once more.</p>
                    <div className="flex flex-wrap gap-3 mb-4">
                        <button onClick={() => window.location.reload()} className="px-4 py-2 rounded-[12px] bg-red-700 text-white font-semibold">Reload page</button>
                        <a href="/" className="px-4 py-2 rounded-[12px] bg-white border border-red-200 text-red-800 font-semibold no-underline">Go to home page</a>
                    </div>
                    <details className="whitespace-pre-wrap text-red-700 bg-red-100 p-4 rounded overflow-auto text-sm">
                        {this.state.error && this.state.error.toString()}
                        <br />
                        {this.state.errorInfo && this.state.errorInfo.componentStack}
                    </details>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
