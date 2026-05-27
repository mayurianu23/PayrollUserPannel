import React from "react";

function Reports() {

  const employees = [
    { name: "Rahul", amount: 30000, status: "Completed", bank: "HDFC" },
    { name: "Priya", amount: 25000, status: "Pending", bank: "SBI" },
    { name: "Amit", amount: 40000, status: "Completed", bank: "ICICI" },
  ];

  const total = employees.reduce((a, b) => a + b.amount, 0);
  const paid = employees.filter(e => e.status === "Completed")
    .reduce((a, b) => a + b.amount, 0);

  const pending = total - paid;

  return (
    <div>

      <h2>Reports / Salary Insights</h2>

      {/* SUMMARY */}
      <div className="stats">

        <div className="stat-box">
          <p>Total Salary</p>
          <h2>₹{total}</h2>
        </div>

        <div className="stat-box">
          <p>Paid Salary</p>
          <h2>₹{paid}</h2>
        </div>

        <div className="stat-box">
          <p>Pending Salary</p>
          <h2>₹{pending}</h2>
        </div>

      </div>

      {/* TABLE */}
      <div className="card">
        <h4>Salary Status</h4>

        <table className="mini-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((e, i) => (
              <tr key={i}>
                <td>{e.name}</td>
                <td>₹{e.amount}</td>
                <td>{e.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Reports;