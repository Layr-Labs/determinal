import React, { useState, useEffect, useRef } from 'react';
import './TokensDialog.css';

const TokensDialog = ({ onSubmit, onClose, currentTokens }) => {
  const [tokens, setTokens] = useState(currentTokens || 120);
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const tokensValue = parseInt(tokens, 10);
    if (tokensValue > 0) {
      onSubmit(tokensValue);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="dialog-overlay" onClick={handleOverlayClick}>
      <div className="dialog-container">
        <div className="dialog-header">
          <h2>Set Max Tokens</h2>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="dialog-form">
          <div className="form-group">
            <label htmlFor="tokens-input" className="form-label">
              Enter maximum tokens for AI responses:
            </label>
            <input
              ref={inputRef}
              id="tokens-input"
              type="number"
              value={tokens}
              onChange={(e) => setTokens(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="120"
              className="tokens-input"
              min="1"
              max="4000"
              autoComplete="off"
            />
            <p className="form-help">
              Higher values allow for longer responses but may increase response time and cost.
              Recommended range: 50-1000 tokens.
            </p>
          </div>
          
          <div className="dialog-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="save-button"
              disabled={!tokens || tokens <= 0}
            >
              Save Tokens
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TokensDialog;
