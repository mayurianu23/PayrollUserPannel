import React from "react";

function Help() {
  return (
    <div>

      <h2>Help & Support</h2>

      <div className="card">
        <h4>📌 How to use this system?</h4>
        <ul>
          <li>Add employee from Employee section</li>
          <li>Process salary using "Transfer Salary"</li>
          <li>Check reports in Reports section</li>
        </ul>
      </div>

      <div className="card">
        <h4>📞 Contact Support</h4>
        <p>Email: support@technokraft.com</p>
        <p>Phone: +91 9876543210</p>
      </div>

      <div className="card">
        <h4>❓ FAQs</h4>
        <ul>
          <li>How to edit employee? → Click Edit button</li>
          <li>How to delete? → Click Delete</li>
          <li>Salary not processed? → Check status</li>
        </ul>
      </div>

    </div>
  );
}

export default Help;