import { Component, type ErrorInfo, type ReactNode } from 'react';

type ScreenErrorBoundaryProps = {
  children: ReactNode;
};

type ScreenErrorBoundaryState = {
  error: Error | null;
};

export default class ScreenErrorBoundary extends Component<
  ScreenErrorBoundaryProps,
  ScreenErrorBoundaryState
> {
  state: ScreenErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ScreenErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Screen failed to render', error, info.componentStack);
  }

  render(): ReactNode {
    if (this.state.error !== null) {
      return (
        <main className="min-h-screen bg-canvas text-text">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-16">
            <header className="space-y-3">
              <p className="text-xs tracking-[0.35em] text-text/60 uppercase">GWT:NZ Companion</p>
              <h1 className="text-3xl font-semibold sm:text-4xl">
                This screen could not be opened
              </h1>
              <p className="max-w-2xl text-sm text-text/70">
                A new version of the app may have been installed. Reload to open it; anything
                entered on this screen before the reload is cleared.
              </p>
            </header>
            <div>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="min-h-11 rounded-full border border-primary bg-primary/20 px-5 text-xs font-semibold tracking-[0.2em] text-primary uppercase transition hover:bg-primary/30"
              >
                Reload
              </button>
            </div>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
