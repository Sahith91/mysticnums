import React, { useState, useEffect } from 'react';
import './InstructionModal.css';

const InstructionModal = ({ isInstructionsModalOpen, closeModal }) => {
  const [open, setOpen] = useState(isInstructionsModalOpen);

  useEffect(() => {
    // prevent background scroll when modal is open
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="instr-overlay" role="dialog" aria-modal="true" aria-label="Instructions">
      <div className="instr-modal instr-modal-centered">
        <button className="instr-close" onClick={() => closeModal()} aria-label="Close instructions">✕</button>
        <h2 className="instr-title">How to play</h2>
        <p className="instr-lead">Follow the steps carefully — the trick works every time.</p>
        <ol className="instr-list">
          <li>Choose any number between <strong>10 and 99</strong> from the grid.</li>
          <li>Add the two digits of your chosen number together (for example if you choose 47, 4 + 7 = 11).</li>
          <li>Subtract that sum from your original number (for example, 47 − 11 = 36).</li>
          <li>When the result is ready, close this box and continue with the game to see the prediction.</li>
        </ol>
        <div className="instr-actions">
          <button className="btn" onClick={() => closeModal()}>Start</button>
        </div>
      </div>
    </div>
  );
};

export default InstructionModal;