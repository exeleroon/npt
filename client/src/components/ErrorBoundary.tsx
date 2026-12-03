import React from "react";

interface ErrorBoundaryProps {
    /** Rendered instead of the children once any of them throws while rendering. */
    fallback: React.ReactNode;
    children: React.ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
}

/**
 * Contains a rendering failure to one part of the page. Used around the WebGL scene: a lost
 * context or an unsupported GPU must cost the visitor the globe, not the whole landing page.
 * (Error boundaries are the one thing React still requires a class for.)
 */
export default class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    state: ErrorBoundaryState = {hasError: false};

    static getDerivedStateFromError(): ErrorBoundaryState {
        return {hasError: true};
    }

    componentDidCatch(error: Error) {
        console.error('Rendering failed, showing the fallback instead:', error);
    }

    render() {
        return this.state.hasError ? this.props.fallback : this.props.children;
    }
}
