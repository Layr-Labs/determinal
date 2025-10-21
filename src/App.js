import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Chat from './components/Chat';
import ApiKeyDialog from './components/ApiKeyDialog';
import TokensDialog from './components/TokensDialog';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [maxTokens, setMaxTokens] = useState(120);
  const [streamingEnabled, setStreamingEnabled] = useState(false);
  const [showApiKeyDialog, setShowApiKeyDialog] = useState(false);
  const [showTokensDialog, setShowTokensDialog] = useState(false);

  // Load API key and max tokens from localStorage on component mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem('determinal_api_key');
    const savedMaxTokens = localStorage.getItem('determinal_max_tokens');
    const savedStreaming = localStorage.getItem('determinal_streaming');
    if (savedApiKey) {
      setApiKey(savedApiKey);
    }
    if (savedMaxTokens) {
      setMaxTokens(parseInt(savedMaxTokens, 10));
    }
    if (savedStreaming) {
      setStreamingEnabled(savedStreaming === 'true');
    }
  }, []);

  // Save API key to localStorage when it changes
  useEffect(() => {
    if (apiKey) {
      localStorage.setItem('determinal_api_key', apiKey);
    } else {
      localStorage.removeItem('determinal_api_key');
    }
  }, [apiKey]);

  // Save max tokens to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('determinal_max_tokens', maxTokens.toString());
  }, [maxTokens]);

  // Save streaming preference
  useEffect(() => {
    localStorage.setItem('determinal_streaming', streamingEnabled ? 'true' : 'false');
  }, [streamingEnabled]);

  const handleApiKeySubmit = (key) => {
    setApiKey(key);
    setShowApiKeyDialog(false);
  };

  const handleApiKeyClick = () => {
    setShowApiKeyDialog(true);
  };

  const handleApiKeyClose = () => {
    setShowApiKeyDialog(false);
  };

  const handleTokensSubmit = (tokens) => {
    setMaxTokens(tokens);
    setShowTokensDialog(false);
  };

  const handleTokensClick = () => {
    setShowTokensDialog(true);
  };

  const handleTokensClose = () => {
    setShowTokensDialog(false);
  };

  const handleStreamingClick = () => {
    setStreamingEnabled((prev) => !prev);
  };

  return (
    <div className="App">
      <Header 
        onApiKeyClick={handleApiKeyClick}
        onTokensClick={handleTokensClick}
        onStreamingClick={handleStreamingClick}
        hasApiKey={!!apiKey}
        maxTokens={maxTokens}
        streamingEnabled={streamingEnabled}
      />
      <Chat apiKey={apiKey} maxTokens={maxTokens} streamingEnabled={streamingEnabled} onApiKeyRequired={() => setShowApiKeyDialog(true)} />
      {showApiKeyDialog && (
        <ApiKeyDialog
          onSubmit={handleApiKeySubmit}
          onClose={handleApiKeyClose}
          currentApiKey={apiKey}
        />
      )}
      {showTokensDialog && (
        <TokensDialog
          onSubmit={handleTokensSubmit}
          onClose={handleTokensClose}
          currentTokens={maxTokens}
        />
      )}
    </div>
  );
}

export default App;
