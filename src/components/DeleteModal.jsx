import React, { useEffect, useRef } from 'react';
import './DeleteModal.css';

const DeleteModal = ({ isOpen, onClose, onConfirm, invoiceId }) => {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      // Focus trap
      const focusableElements = modalRef.current.querySelectorAll('button');
      if (focusableElements.length > 0) {
        focusableElements[1].focus(); // Focus delete button or cancel depending on preference
      }
    }

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content" role="dialog" aria-modal="true" ref={modalRef}>
        <h2>Confirm Deletion</h2>
        <p>Are you sure you want to delete invoice #{invoiceId}? This action cannot be undone.</p>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
