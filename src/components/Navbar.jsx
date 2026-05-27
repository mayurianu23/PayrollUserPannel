import React, { useState, useRef, useEffect } from "react";
import ProfileModal from "../components/ProfileModal";
import AccountSettingsModal from "../components/AccountSettingsModal";
import ResetPasswordModal from "../components/ResetPasswordModal";
import NotificationsModal from "../components/NotificationsModal";
import HelpSupportModal from "../components/HelpSupportModal";
import LogoutModal from "../components/LogoutModal";
function Navbar({ toggleSidebar }) {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const dropdownRef = useRef();

  //  click outside close
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/*  NAVBAR */}
      <nav className="top-navbar">
        {/* LEFT */}
        <div className="nav-left">
          <button className="toggle-btn" onClick={toggleSidebar}>
            <i className="bi bi-list"></i>
          </button>

          <h4 className="page-title">Dashboard Overview</h4>
        </div>

        {/* RIGHT */}
        <div className="nav-right">
          {/* 🔍 Search */}
          <div className="search-container">
            <i className="bi bi-search"></i>
            <input type="text" placeholder="Search data..." />
          </div>

          {/* 👤 Profile Dropdown */}
          <div className="user-profile-dropdown" ref={dropdownRef}>
            <button className="user-profile-btn" onClick={() => setOpen(!open)}>
              <img
                src="https://ui-avatars.com/api/?name=Mayuri+Tarle&background=4f46e5&color=fff"
                className="user-avatar"
                alt="user"
              />

              <div className="user-details">
                <div className="user-name">Mayuri Tarle</div>
                <div className="user-role">Super Admin</div>
              </div>

              <i className="bi bi-chevron-down dropdown-arrow"></i>
            </button>

            {/* 🔥 Dropdown */}
            {open && (
              <div className="user-dropdown-menu show">
                <div className="dropdown-header">
                  <h6>Mayuri Tarle</h6>
                  <p>mayuri@technokraft.com</p>
                </div>

                {/* ✅ FIX: close dropdown + open modal */}
                <div
                  className="dropdown-item"
                  onClick={() => {
                    setProfileOpen(true);
                    setOpen(false); // dropdown band
                  }}
                >
                  <i className="bi bi-person"></i>
                  <span>My Profile</span>
                </div>
                <div
                  className="dropdown-item"
                  onClick={() => {
                    setSettingsOpen(true);
                    setOpen(false);
                  }}
                >
                  <i className="bi bi-gear"></i>
                  <span>Account Settings</span>
                </div>

                <div
                  className="dropdown-item"
                  onClick={() => {
                    setResetOpen(true);
                    setOpen(false);
                  }}
                >
                  <i className="bi bi-key"></i>
                  <span>Reset Password</span>
                </div>

                <div
                  className="dropdown-item"
                  onClick={() => {
                    setNotifyOpen(true);
                    setOpen(false);
                  }}
                >
                  <i className="bi bi-bell"></i>
                  <span>Notifications</span>
                </div>

                <div className="dropdown-divider"></div>

                <div
                  className="dropdown-item"
                  onClick={() => {
                    setHelpOpen(true);
                    setOpen(false);
                  }}
                >
                  <i className="bi bi-question-circle"></i>
                  <span>Help & Support</span>
                </div>

                <div className="dropdown-divider"></div>
                <button
                  className="btn-logout"
                  onClick={() => setLogoutOpen(true)}
                >
                  <i className="bi bi-box-arrow-right"></i>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <ProfileModal show={profileOpen} onClose={() => setProfileOpen(false)} />

      <AccountSettingsModal
        show={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
      <ResetPasswordModal
        show={resetOpen}
        onClose={() => setResetOpen(false)}
      />
      <NotificationsModal
        show={notifyOpen}
        onClose={() => setNotifyOpen(false)}
      />
      <HelpSupportModal show={helpOpen} onClose={() => setHelpOpen(false)} />

      <LogoutModal
        show={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={() => {
          setLogoutOpen(false);
          console.log("Logged out"); // yaha navigate("/login") kar
        }}
      />
    </>
  );
}

export default Navbar;
