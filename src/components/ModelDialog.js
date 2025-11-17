import React, { useCallback, useEffect, useState } from 'react';
import './ModelDialog.css';

const ModelDialog = ({ apiKey, currentModel, onSubmit, onClose, onRequestApiKey }) => {
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState(currentModel);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setSelectedModel(currentModel);
  }, [currentModel]);

  const fetchModels = useCallback(async () => {
    if (!apiKey) {
      setError('Set an API key to load models.');
      setModels([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:3002/api/models', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ apiKey })
      });

      if (!response.ok) {
        throw new Error(`Unable to load models: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      const list = data?.data || [];

      setModels(list);

      if (list.length > 0 && !list.find((model) => model.id === currentModel)) {
        setSelectedModel(list[0].id);
      }
    } catch (err) {
      setError(err.message || 'Failed to load models.');
      setModels([]);
    } finally {
      setIsLoading(false);
    }
  }, [apiKey, currentModel]);

  useEffect(() => {
    fetchModels();
  }, [fetchModels]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedModel) {
      onSubmit(selectedModel);
    }
  };

  return (
    <div className="dialog-overlay" onClick={handleOverlayClick}>
      <div className="dialog-container model-dialog">
        <div className="dialog-header">
          <h2>Select Model</h2>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>
        <form className="dialog-form" onSubmit={handleSubmit}>
          {!apiKey && (
            <div className="model-empty">
              <p>Provide an EigenAI API key to load the available models.</p>
              <button
                type="button"
                className="save-button"
                onClick={() => {
                  onClose();
                  onRequestApiKey();
                }}
              >
                Set API Key
              </button>
            </div>
          )}

          {apiKey && (
            <>
              <div className="model-dialog-actions">
                <button
                  type="button"
                  className="refresh-button"
                  onClick={fetchModels}
                  disabled={isLoading}
                >
                  {isLoading ? 'Loading…' : 'Reload'}
                </button>
              </div>
              {error && <div className="model-error">{error}</div>}
              <div className="model-list">
                {models.length === 0 && !isLoading && !error && (
                  <p className="model-empty">No models returned by the API.</p>
                )}
                {models.map((model) => (
                  <label
                    key={model.id}
                    className={`model-item ${selectedModel === model.id ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="model"
                      value={model.id}
                      checked={selectedModel === model.id}
                      onChange={() => setSelectedModel(model.id)}
                    />
                    <div>
                      <div className="model-id">{model.id}</div>
                      <div className="model-meta">
                        {model.description}
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              <div className="dialog-actions">
                <button type="button" className="cancel-button" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="save-button" disabled={!selectedModel}>
                  Use Model
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default ModelDialog;
