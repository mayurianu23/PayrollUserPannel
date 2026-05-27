import React from "react";

function LogoutModal({ show, onClose, onConfirm }) {
  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="logout-modal">

        {/* ICON */}
        <div className="logout-icon">
          <i className="bi bi-exclamation-lg"></i>
        </div>

        {/* TITLE */}
        <h3>Logout?</h3>
        <p>Are you sure you want to end your session?</p>

        {/* BUTTONS */}
        <div className="logout-actions">
          <button className="btn-primary-custom" onClick={onConfirm}>
            Yes, logout
          </button>

          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}

export default LogoutModal;