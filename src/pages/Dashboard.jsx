import React from "react";
import StatCard from "../components/StatCard";

//  CHART IMPORTS
import { Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

function Dashboard() {

  //  LINE CHART DATA
  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Salary Trend",
        data: [20000, 25000, 18000, 30000, 28000, 32000],
        borderColor: "#4f46e5",
        backgroundColor: "rgba(79,70,229,0.1)",
        tension: 0.4,
      },
    ],
  };

  // 🔥 PIE CHART DATA
  const pieData = {
    labels: ["SBI", "HDFC", "ICICI"],
    datasets: [
      {
        data: [12, 20, 10],
        backgroundColor: ["#6366f1", "#10b981", "#f59e0b"],
      },
    ],
  };

  return (
    <>
      {/* TOP CARDS */}
      <div className="row g-3 mb-4">

        <StatCard
          title="Employee"
          value="342"
          icon="bi bi-people-fill"
          color="bg-blue-soft text-blue"
          trend="12.5%"
          trendType="up"
        />

        <StatCard
          title="Salary"
          value="₹20000"
          icon="bi bi-check-circle-fill"
          color="bg-green-soft text-green"
          trend="8.2%"
          trendType="up"
        />

        <StatCard
          title="Credit"
          value="₹450000"
          icon="bi bi-hourglass-split"
          color="bg-orange-soft text-orange"
          trend="3.1%"
          trendType="down"
        />

        <StatCard
          title="Debit"
          value="₹6700"
          icon="bi bi-briefcase-fill"
          color="bg-purple-soft text-purple"
          trend="24%"
          trendType="up"
        />
        
      </div>

      {/*  CHART SECTION */}
      <div className="dashboard-grid">

        <div className="card">
          <h4>Salary Trend</h4>
          <Line data={lineData} />
        </div>

        <div className="card">
          <h4>Employee Distribution</h4>
          <Doughnut data={pieData} />
        </div>

      </div>

      {/*  SECOND GRID */}
      <div className="dashboard-grid">

        <div className="card">
          <h4>Recent Activity</h4>
          <div className="activity">
            <p>✔ Salary processed for Rahul</p>
            <p>➕ New employee added</p>
            <p>⚠ Payment pending</p>
          </div>
        </div>

        <div className="card">
          <h4>Quick Actions</h4>
          <div className="quick-actions">
            <button>+ Add Employee</button>
            <button>+ Process Payroll</button>
            <button>+ Generate Report</button>
          </div>
        </div>

      </div>

      {/* MINI TABLE */}
      <div className="card">
        <h4>Recent Employees</h4>

        <table className="mini-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Priya</td>
              <td>Developer</td>
              <td>Active</td>
            </tr>
            <tr>
              <td>Rahul</td>
              <td>Manager</td>
              <td>Active</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* NOTIFICATIONS */}
      <div className="card">
        <h4>Notifications</h4>

        <ul className="notify-list">
          <li>New intern joined</li>
          <li>Salary credited</li>
          <li>System update</li>
        </ul>
      </div>
    </>
  );
}
  
export default Dashboard;