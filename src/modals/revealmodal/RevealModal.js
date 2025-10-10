import React, { useEffect } from 'react';
import './RevealModal.css';

const RevealModal = ({ open = false, symbol = '', onClose = () => {} }) => {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = open ? 'hidden' : prevOverflow;
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="reveal-modal-overlay" role="dialog" aria-modal="true" aria-label="Reveal dialog">
      <div className="reveal-modal" tabIndex="-1">
        <button className="reveal-close" onClick={onClose} aria-label="Close reveal modal">✕</button>

        <header className="reveal-header">
          <h2 className="reveal-title">Focus on the Symbol</h2>
          <p className="reveal-sub">All multiples of 9 share this symbol</p>
        </header>

        <div className="reveal-body">
          <div className="symbol-display" aria-hidden="true">{symbol}</div>
          <p className="reveal-instructions">
            Choose a number between 10 and 99. Add its two digits and subtract that sum from the original number.
            Concentrate on the resultant number's symbol shown above.
          </p>
        </div>

        <footer className="reveal-actions">
          <button className="btn reveal-confirm" onClick={onClose} type="button">Play again</button>
        </footer>
      </div>
    </div>
  );
};

export default RevealModal;
