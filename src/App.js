import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Chat from './components/Chat';
import ApiKeyDialog from './components/ApiKeyDialog';
import TokensDialog from './components/TokensDialog';
import SeedDialog from './components/SeedDialog';
import ModelDialog from './components/ModelDialog';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [maxTokens, setMaxTokens] = useState(120);
  const [seed, setSeed] = useState(42);
  const [streamingEnabled, setStreamingEnabled] = useState(false);
  const [selectedModel, setSelectedModel] = useState('gpt-oss-120b-f16');
  const [showApiKeyDialog, setShowApiKeyDialog] = useState(false);
  const [showTokensDialog, setShowTokensDialog] = useState(false);
  const [showSeedDialog, setShowSeedDialog] = useState(false);
  const [showModelDialog, setShowModelDialog] = useState(false);

  // Load API key and max tokens from localStorage on component mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem('determinal_api_key');
    const savedMaxTokens = localStorage.getItem('determinal_max_tokens');
    const savedSeed = localStorage.getItem('determinal_seed');
    const savedStreaming = localStorage.getItem('determinal_streaming');
    const savedModel = localStorage.getItem('determinal_model');
    if (savedApiKey) {
      setApiKey(savedApiKey);
    }
    if (savedMaxTokens) {
      setMaxTokens(parseInt(savedMaxTokens, 10));
    }
    if (savedSeed) {
      setSeed(parseInt(savedSeed, 10));
    }
    if (savedStreaming) {
      setStreamingEnabled(savedStreaming === 'true');
    }
    if (savedModel) {
      setSelectedModel(savedModel);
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

  // Save seed to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('determinal_seed', seed.toString());
  }, [seed]);

  // Save streaming preference
  useEffect(() => {
    localStorage.setItem('determinal_streaming', streamingEnabled ? 'true' : 'false');
  }, [streamingEnabled]);

  // Save selected model
  useEffect(() => {
    localStorage.setItem('determinal_model', selectedModel);
  }, [selectedModel]);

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

  const handleSeedSubmit = (newSeed) => {
    setSeed(newSeed);
    setShowSeedDialog(false);
  };

  const handleSeedClick = () => {
    setShowSeedDialog(true);
  };

  const handleSeedClose = () => {
    setShowSeedDialog(false);
  };

  const handleStreamingClick = () => {
    setStreamingEnabled((prev) => !prev);
  };

  const handleModelClick = () => {
    setShowModelDialog(true);
  };

  const handleModelSubmit = (modelId) => {
    setSelectedModel(modelId);
    setShowModelDialog(false);
  };

  const handleModelClose = () => {
    setShowModelDialog(false);
  };

  return (
    <div className="App">
      <Header 
        onApiKeyClick={handleApiKeyClick}
        onTokensClick={handleTokensClick}
        onSeedClick={handleSeedClick}
        onStreamingClick={handleStreamingClick}
        onModelClick={handleModelClick}
        hasApiKey={!!apiKey}
        maxTokens={maxTokens}
        seed={seed}
        streamingEnabled={streamingEnabled}
        selectedModel={selectedModel}
      />
      <Chat
        apiKey={apiKey}
        maxTokens={maxTokens}
        seed={seed}
        streamingEnabled={streamingEnabled}
        model={selectedModel}
        onApiKeyRequired={() => setShowApiKeyDialog(true)} 
      />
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
      {showSeedDialog && (
        <SeedDialog
          onSubmit={handleSeedSubmit}
          onClose={handleSeedClose}
          currentSeed={seed}
        />
      )}
      {showModelDialog && (
        <ModelDialog
          apiKey={apiKey}
          currentModel={selectedModel}
          onSubmit={handleModelSubmit}
          onClose={handleModelClose}
          onRequestApiKey={handleApiKeyClick}
        />
      )}
    </div>
  );
}

export default App;
