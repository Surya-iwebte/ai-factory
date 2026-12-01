import React, { Component } from 'react';

interface ErrorBoundaryState {
    hasError: boolean;
}

export class ErrorBoundary extends Component<{}, ErrorBoundaryState> {
    constructor(props: {}) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error) {
        return { hasError: true };
    }

    componentDidCatch(error: Error): void {
        console.error('Error captured in ErrorBoundary:', error);
        // Log the error to an error reporting service
    }

    render() {
        if (this.state.hasError) {
            return <h1>Something went wrong. Please try again.</h1>;
        }

        return this.props.children;
    }
},
