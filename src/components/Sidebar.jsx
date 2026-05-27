import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import logo from "../assets/tts-logo-ev.png";

function Sidebar({ collapsed }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to end your session?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, logout",
      confirmButtonColor: "#4f46e5",
      cancelButtonColor: "#cbd5e1",
    }).then((result) => {
      if (result.isConfirmed) {
        // REMOVE AUTH
        localStorage.removeItem("auth");

        //  SUCCESS MESSAGE
        Swal.fire({
          title: "Logged out!",
          text: "You have been logged out.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });

        //  REDIRECT AFTER SHORT DELAY
        setTimeout(() => {
          navigate("/login");
        }, 1500);
      }
    });
  };

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      {/* LOGO */}
      <div className="sidebar-header">
        <div className="brand">
          <div className="brand-logo">
            <img src={logo} alt="TechnoKraft Logo" />
          </div>

          <div className="brand-content">
            <span className="brand-text">TechnoKraft</span>
            <p style={{ fontSize: "14px" }}>Training & Solution</p>
          </div>
        </div>
      </div>

      {/* MENU */}
      <ul className="sidebar-menu">
        <li>
          <NavLink to="/" className="menu-link">
            <i className="bi bi-speedometer2"></i>
            <span>Dashboard</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/employees" className="menu-link">
            <i className="bi bi-people"></i>
            <span>Employee</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/settings" className="menu-link">
            <i className="bi bi-gear"></i>
            <span>Settings</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/reports" className="menu-link">
            <i className="bi bi-bar-chart-line"></i>
            <span>Reports</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/help" className="menu-link">
            <i className="bi bi-life-preserver"></i>
            <span>Help</span>
          </NavLink>
        </li>
        <li>
  <NavLink to="/leave" className="menu-link">
    <i className="bi bi-calendar-check"></i>
    <span>Leave</span>
  </NavLink>
</li>
<li>
  <NavLink to="/attendance" className="menu-link">
    <i className="bi bi-clock-history"></i>
    <span>Attendance</span>
  </NavLink>
</li>


<li>
  <NavLink to="/payroll" className="menu-link">
    <i className="bi bi-cash-stack"></i>
    <span>Payroll</span>
  </NavLink>
</li>
<li>
  <NavLink to="/profile" className="menu-link">
    <i className="bi bi-person-circle"></i>
    <span>Profile</span>
  </NavLink>
</li>
      </ul>

      {/* FOOTER */}
      <div className="sidebar-footer">
        <div className="user-mini-profile">
          <img
            src="https://ui-avatars.com/api/?name=Mayuri+Tarle&background=4f46e5&color=fff"
            alt="user"
          />

          <div className="user-info">
            <h6>Mayuri Tarle</h6>
            <small>Super Admin</small>
          </div>
        </div>

        <button className="btn-logout" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right"></i>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
