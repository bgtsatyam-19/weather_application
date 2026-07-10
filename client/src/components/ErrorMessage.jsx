import React from 'react';
import '../styles/messages.css';

const ErrorMessage = ({ message, onDismiss }) => {
  if (!message) {
    return null;
  }

  React.useEffect(() => {
    const timer = setTimeout(onDismiss, 5000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="error-container">
      <div className="error-message">
        <span className="error-icon">⚠️</span>
        <span>{message}</span>
        <button className="error-close" onClick={onDismiss} aria-label="Dismiss error">
          ✕
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;
