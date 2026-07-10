import React, { useEffect } from 'react';
import '../styles/messages.css';

const SuccessMessage = ({ message, onDismiss, visible }) => {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(onDismiss, 3000);
      return () => clearTimeout(timer);
    }
  }, [visible, onDismiss]);

  if (!visible || !message) {
    return null;
  }

  return (
    <div className="success-container">
      <div className="success-message">
        <span className="success-icon">✓</span>
        <span>{message}</span>
      </div>
    </div>
  );
};

export default SuccessMessage;
