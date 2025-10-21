import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Chat from './components/Chat';
import ApiKeyDialog from './components/ApiKeyDialog';
import TokensDialog from './components/TokensDialog';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [maxTokens, setMaxTokens] = useState(120);
  const [showApiKeyDialog, setShowApiKeyDialog] = useState(false);
  const [showTokensDialog, setShowTokensDialog] = useState(false);

  // Load API key and max tokens from localStorage on component mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem('determinal_api_key');
    const savedMaxTokens = localStorage.getItem('determinal_max_tokens');
    if (savedApiKey) {
      setApiKey(savedApiKey);
    }
    if (savedMaxTokens) {
      setMaxTokens(parseInt(savedMaxTokens, 10));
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

  return (
    <div className="App">
      <Header 
        onApiKeyClick={handleApiKeyClick}
        onTokensClick={handleTokensClick}
        hasApiKey={!!apiKey}
        maxTokens={maxTokens}
      />
      <Chat apiKey={apiKey} maxTokens={maxTokens} onApiKeyRequired={() => setShowApiKeyDialog(true)} />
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
