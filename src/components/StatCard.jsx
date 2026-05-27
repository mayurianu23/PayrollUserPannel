import React from "react";

function StatCard({ title, value, icon, color, trend, trendType }) {
  return (
    <div className="col-12 col-sm-6 col-xl-3">
      <div className="stat-card">

        <div className={`stat-icon ${color}`}>
          <i className={icon}></i>
        </div>

        <div className="stat-details">
          <h6>{title}</h6>
          <h3>{value}</h3>

          <span className={`trend ${trendType}`}>
            <i className={`bi ${trendType === "up" ? "bi-arrow-up-short" : "bi-arrow-down-short"}`}></i>
            {trend}
          </span>
        </div>

      </div>
    </div>
  );
}

export default StatCard;