import React from "react";

function Attendance() {
  const data = [
    { name: "Rahul", status: "Present" },
    { name: "Priya", status: "Absent" },
  ];

  return (
    <div>
      <h2>Attendance</h2>

      <div className="card">
        <h4>Daily Attendance</h4>

        <table className="mini-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {data.map((d, i) => (
              <tr key={i}>
                <td>{d.name}</td>
                <td>{d.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Attendance;