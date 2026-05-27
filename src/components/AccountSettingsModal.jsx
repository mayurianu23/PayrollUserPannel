import React, { useState } from "react";

function AccountSettingsModal({ show, onClose }) {
  const [tab, setTab] = useState("general");

  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="settings-modal">

        {/* HEADER */}
        <div className="modal-header">
          <h4>Account Settings</h4>
          <button onClick={onClose}>✕</button>
        </div>

        {/* TABS */}
        <div className="settings-tabs">
          <button
            className={tab === "general" ? "active" : ""}
            onClick={() => setTab("general")}
          >
            ⚙ General
          </button>

          <button
            className={tab === "security" ? "active" : ""}
            onClick={() => setTab("security")}
          >
             Security
          </button>

          <button
            className={tab === "notifications" ? "active" : ""}
            onClick={() => setTab("notifications")}
          >
             Notifications
          </button>
        </div>

        {/* BODY */}
        <div className="settings-body">

          {tab === "general" && (
            <>
              <label>Language</label>
              <input className="form-control" value="English (US)" />

              <label>Timezone</label>
              <input className="form-control" value="Asia/Kolkata (IST)" />

              <label>Date Format</label>
              <input className="form-control" value="DD/MM/YYYY" />

              <div className="toggle">
                <label>Enable Dark Mode</label>
                <input type="checkbox" />
              </div>

              <div className="toggle">
                <label>Auto-save changes</label>
                <input type="checkbox" defaultChecked />
              </div>
            </>
          )}

          {tab === "security" && <p>Security settings here...</p>}
          {tab === "notifications" && <p>Notification settings here...</p>}

        </div>

        {/* FOOTER */}
        <div className="modal-footer">
          <button onClick={onClose}>Cancel</button>
          <button className="btn-primary-custom">✔ Save Settings</button>
        </div>

      </div>
    </div>
  );
}

export default AccountSettingsModal;