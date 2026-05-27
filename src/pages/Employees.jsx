import React, { useState } from "react";

function Employee() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Priya Sharma",
      role: "Software Engineer",
      bank: "HDFC",
      amount: 55000,
      status: "Completed",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    id: null,
    name: "",
    role: "",
    bank: "",
    amount: "",
  });

  // ✅ ADD
  const handleAdd = () => {
    if (!form.name || !form.role || !form.amount) {
      alert("Fill required fields");
      return;
    }

    const newEmployee = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount),
      status: "Pending",
    };

    setEmployees([...employees, newEmployee]);
    resetForm();
  };

  // ✅ DELETE
  const handleDelete = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  // ✅ VIEW
  const handleView = (emp) => {
    setSelectedEmployee(emp);
  };

  // ✅ EDIT
  const handleEdit = (emp) => {
    setForm(emp);
    setIsEditing(true);
    setShowForm(true);
  };

  // ✅ UPDATE
  const handleUpdate = () => {
    const updatedList = employees.map((emp) =>
      emp.id === form.id
        ? { ...form, amount: Number(form.amount) }
        : emp
    );

    setEmployees(updatedList);
    resetForm();
  };

  //  PROCESS SALARY (NO TOGGLE ❌)
  const handleStatus = (id) => {
    const updated = employees.map((emp) =>
      emp.id === id
        ? { ...emp, status: "Completed" }
        : emp
    );

    setEmployees(updated);
    alert("Salary Transferred Successfully 💸");
  };

  // ✅ RESET
  const resetForm = () => {
    setForm({ id: null, name: "", role: "", bank: "", amount: "" });
    setShowForm(false);
    setIsEditing(false);
  };

  // ✅ REPORTS CALCULATION
  const totalSalary = employees.reduce((acc, curr) => acc + curr.amount, 0);

  const avgSalary = employees.length
    ? Math.floor(totalSalary / employees.length)
    : 0;

  const maxSalary = employees.length
    ? Math.max(...employees.map((e) => e.amount))
    : 0;

  const minSalary = employees.length
    ? Math.min(...employees.map((e) => e.amount))
    : 0;

  return (
    <div className="content-area">

      {/* HEADER */}
      <div className="employee-top">
        <button className="btn-add" onClick={() => setShowForm(true)}>
          + Add Employee
        </button>
      </div>

      {/* REPORTS */}
      <h3 style={{ marginTop: "10px", color: "#0b2d90" }}>
        Reports / Salary Insights
      </h3>

      <div className="stats">
        <div className="stat-box">
          <p>Total Employees</p>
          <h2>{employees.length}</h2>
        </div>

        <div className="stat-box">
          <p>Total Salary</p>
          <h2>₹{totalSalary}</h2>
        </div>

        <div className="stat-box">
          <p>Average Salary</p>
          <h2>₹{avgSalary}</h2>
        </div>

        <div className="stat-box">
          <p>Highest Salary</p>
          <h2>₹{maxSalary}</h2>
        </div>

        <div className="stat-box">
          <p>Lowest Salary</p>
          <h2>₹{minSalary}</h2>
        </div>
      </div>

      {/* FORM */}
      {showForm && (
        <div className="employee-form">
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            placeholder="Role"
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
          />

          <input
            placeholder="Bank"
            value={form.bank}
            onChange={(e) =>
              setForm({ ...form, bank: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
          />

          <button onClick={isEditing ? handleUpdate : handleAdd}>
            {isEditing ? "Update" : "Submit"}
          </button>

          <button onClick={resetForm}>Cancel</button>
        </div>
      )}

      {/* VIEW */}
      {selectedEmployee && (
        <div className="view-box">
          <h3>Employee Details</h3>
          <p>Name: {selectedEmployee.name}</p>
          <p>Role: {selectedEmployee.role}</p>
          <p>Bank: {selectedEmployee.bank}</p>
          <p>Amount: ₹{selectedEmployee.amount}</p>

          <button onClick={() => setSelectedEmployee(null)}>
            Close
          </button>
        </div>
      )}

      {/* TABLE */}
      <div className="employee-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Bank</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.role}</td>
                <td>{emp.bank}</td>
                <td>₹{emp.amount}</td>

                <td>
                  <span className={`status ${emp.status}`}>
                    {emp.status === "Completed" ? "Paid" : "Not Paid"}
                  </span>
                </td>

                <td>
                  <button onClick={() => handleView(emp)}>View</button>
                  <button onClick={() => handleEdit(emp)}>Edit</button>

                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </button>

                  <button
                    onClick={() => handleStatus(emp.id)}
                    disabled={emp.status === "Completed"}
                  >
                    {emp.status === "Completed"
                      ? "Paid"
                      : "Transfer Salary"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Employee;