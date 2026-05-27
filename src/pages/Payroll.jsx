import React from "react";

function Payroll() {
  const data = [
    { name: "Rahul", amount: 30000, status: "Paid" },
    { name: "Priya", amount: 25000, status: "Pending" },
  ];

  return (
    <div>
      <h2>Payroll History</h2>

      <div className="card">
        <h4>Salary Transactions</h4>

        <table className="mini-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {data.map((d, i) => (
              <tr key={i}>
                <td>{d.name}</td>
                <td>₹{d.amount}</td>
                <td>{d.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Payroll;