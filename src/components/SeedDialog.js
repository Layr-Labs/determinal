import React, { useState, useEffect, useRef } from 'react';
import './SeedDialog.css';

const SeedDialog = ({ onSubmit, onClose, currentSeed }) => {
  const [seed, setSeed] = useState(currentSeed ?? 42);
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = parseInt(seed, 10);
    if (!Number.isNaN(value)) {
      onSubmit(value);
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
          <h2>Set Seed</h2>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="dialog-form">
          <div className="form-group">
            <label htmlFor="seed-input" className="form-label">
              Enter a numeric seed (deterministic sampling):
            </label>
            <input
              ref={inputRef}
              id="seed-input"
              type="number"
              value={seed}
              onChange={(e) => setSeed(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="42"
              className="tokens-input"
              autoComplete="off"
            />
            <p className="form-help">
              Using the same seed with the same prompt and settings should produce the same response.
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
              disabled={seed === '' || Number.isNaN(parseInt(seed, 10))}
            >
              Save Seed
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SeedDialog;

