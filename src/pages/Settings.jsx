import React, { useState } from "react";

function Settings() {
  const [tab, setTab] = useState("general");

  return (
    <div className="content-area">

      <h3>Settings</h3>

      {/* TABS */}
      <div className="settings-tabs">
        <button onClick={() => setTab("general")} className={tab==="general"?"active":""}>General</button>
        <button onClick={() => setTab("security")} className={tab==="security"?"active":""}>Security</button>
        <button onClick={() => setTab("notifications")} className={tab==="notifications"?"active":""}>Notifications</button>
        <button onClick={() => setTab("appearance")} className={tab==="appearance"?"active":""}>Appearance</button>
      </div>

      {/* CONTENT */}

      {tab === "general" && (
        <div className="settings-card">
          <label>Company Name</label>
          <input placeholder="TechnoKraft" />

          <label>Email</label>
          <input placeholder="admin@company.com" />

          <label>Timezone</label>
          <input placeholder="Asia/Kolkata" />
        </div>
      )}

      {tab === "security" && (
        <div className="settings-card">
          <label>New Password</label>
          <input type="password" placeholder="Enter new password" />

          <label>Confirm Password</label>
          <input type="password" placeholder="Confirm password" />
        </div>
      )}

      {tab === "notifications" && (
        <div className="settings-card">
          <div className="toggle">
            <span>Email Notifications</span>
            <input type="checkbox" defaultChecked />
          </div>

          <div className="toggle">
            <span>App Notifications</span>
            <input type="checkbox" />
          </div>
        </div>
      )}

      {tab === "appearance" && (
        <div className="settings-card">
          <div className="toggle">
            <span>Dark Mode</span>
            <input type="checkbox" />
          </div>
        </div>
      )}

      <button className="btn-save">Save Settings</button>

    </div>
  );
}

export default Settings;