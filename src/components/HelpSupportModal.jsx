import React from "react";

function HelpSupportModal({ show, onClose }) {
  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="help-modal">

        {/* ICON */}
        <div className="help-icon">
          <i className="bi bi-info-circle"></i>
        </div>

        {/* TITLE */}
        <h3>Help & Support</h3>

        {/* CONTACT */}
        <div className="help-section">
          <h5>Contact Support</h5>
          <p>Email: support@technokraft.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

        <hr />

        {/* RESOURCES */}
        <div className="help-section">
          <h5>Resources</h5>
          <ul>
            <li>User Documentation</li>
            <li>Video Tutorials</li>
            <li>FAQ Section</li>
          </ul>
        </div>

        {/* BUTTON */}
        <button className="btn-primary-custom" onClick={onClose}>
          OK
        </button>

      </div>
    </div>
  );
}

export default HelpSupportModal;