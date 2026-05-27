import React, { useState } from "react";

function Leave() {
  const [leaves, setLeaves] = useState([
    { id: 1, name: "Rahul", type: "Sick", status: "Pending" },
    { id: 2, name: "Priya", type: "Casual", status: "Approved" },
  ]);

  return (
    <div>
      <h2>Leave Management</h2>

      <div className="card">
        <h4>Leave Requests</h4>

        <table className="mini-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {leaves.map((l) => (
              <tr key={l.id}>
                <td>{l.name}</td>
                <td>{l.type}</td>
                <td>{l.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Leave;