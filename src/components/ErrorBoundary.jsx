import React from "react";

class ErrorBoundary extends React.Component {
    constructor(props) {
    super(props);
    this.state = { hasError: false };
}

static getDerivedStateFromError(_) {
    return { hasError: true };
}

componentDidCatch(error, info) {
    console.error("Error capturado por ErrorBoundary:", error, info);
}

render() {
    if (this.state.hasError) {
    return <h2>Ups… algo salió mal al renderizar la página.</h2>;
    }

    return this.props.children;
}
}

export default ErrorBoundary;