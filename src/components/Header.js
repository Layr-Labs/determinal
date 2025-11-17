import React from 'react';
import './Header.css';

const Header = ({
  onApiKeyClick,
  onTokensClick,
  onSeedClick,
  onStreamingClick,
  onModelClick,
  hasApiKey,
  maxTokens,
  seed,
  streamingEnabled,
  selectedModel
}) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="title-container">
          <img src="/eigencloud-logo.png" alt="EigenCloud Logo" className="logo" />
          <h1 className="app-title">deTERMinal</h1>
        </div>
        <nav className="header-nav">
          <button
            className="tokens-button model-button"
            onClick={onModelClick}
            title={selectedModel}
          >
            <span>Model:</span>
            <span className="model-button-label">{selectedModel}</span>
          </button>
          <button
            className="tokens-button"
            onClick={onStreamingClick}
          >
            Streaming: {streamingEnabled ? 'On' : 'Off'}
          </button>
          <button
            className="tokens-button"
            onClick={onTokensClick}
          >
            Tokens: {maxTokens}
          </button>
          <button
            className="tokens-button"
            onClick={onSeedClick}
          >
            Seed: {seed}
          </button>
          <button
            className="api-key-button"
            onClick={onApiKeyClick}
          >
            API Key
            <span className={`api-key-indicator ${hasApiKey ? 'valid' : 'invalid'}`}>
              {hasApiKey ? '✓' : '✗'}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
