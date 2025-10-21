import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import './Message.css';

const Message = ({ message }) => {
  const isUser = message.role === 'user';
  const isError = message.isError;
  const [showTooltip, setShowTooltip] = useState(false);

  const formatContent = (content) => {
    if (isUser || isError) {
      // For user messages and errors, use simple text formatting
      return content
        .split('\n')
        .map((line, index) => {
          if (line.trim().startsWith('```')) {
            return <div key={index} className="code-block-marker">{line}</div>;
          }
          return <div key={index}>{line}</div>;
        });
    } else {
      // For assistant messages, render as markdown
      return <ReactMarkdown>{content}</ReactMarkdown>;
    }
  };

  const handleMouseEnter = () => {
    if (message.reasoning) {
      setShowTooltip(true);
    }
  };

  const handleMouseLeave = () => {
    setShowTooltip(false);
  };

  return (
    <div className={`message ${isUser ? 'user-message' : 'assistant-message'} ${isError ? 'error-message' : ''}`}>
      <div className="message-header">
        <span className="message-role">
          {isUser ? 'You' : 'EigenAI'}
          {!isUser && message.reasoning && (
            <span 
              className="reasoning-icon"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              🧠
            </span>
          )}
        </span>
        <span className="message-time">
          {message.timestamp.toLocaleTimeString()}
        </span>
      </div>
      <div className="message-content">
        {formatContent(message.content)}
      </div>
      {showTooltip && message.reasoning && (
        <div className="reasoning-tooltip">
          <div className="tooltip-content">
            <strong>Reasoning:</strong>
            <p>{message.reasoning}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Message;
