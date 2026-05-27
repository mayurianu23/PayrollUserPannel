import React from "react";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">
        <h2>TechnoKraft</h2>
        <p>Smart Payroll Management System</p>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} TechnoKraft. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;