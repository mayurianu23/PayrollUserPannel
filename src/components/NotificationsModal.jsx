import React, { useState } from "react";

function NotificationsModal({ show, onClose }) {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Intern Joined",
      desc: "Priya patil joined Software Development team",
      time: "2 hours ago",
      icon: "bi-person-plus",
    },
    {
      id: 2,
      title: "Task Completed",
      desc: "Project documentation has been completed",
      time: "5 hours ago",
      icon: "bi-check-circle",
    },
    {
      id: 3,
      title: "Pending Review",
      desc: "3 intern applications need your review",
      time: "1 day ago",
      icon: "bi-exclamation-triangle",
    },
    {
      id: 4,
      title: "System Update",
      desc: "New features have been added to the dashboard",
      time: "2 days ago",
      icon: "bi-bell",
    },
  ]);

  if (!show) return null;

  const removeNotification = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  return (
    <div className="modal-overlay">
      <div className="notification-modal">

        {/* HEADER */}
        <div className="modal-header">
          <h4>Notifications</h4>
          <button onClick={onClose}>✕</button>
        </div>

        {/* BODY */}
        <div className="notification-body">

          {notifications.map((n) => (
            <div key={n.id} className="notification-item">

              <div className="icon">
                <i className={`bi ${n.icon}`}></i>
              </div>

              <div className="content">
                <h6>{n.title}</h6>
                <p>{n.desc}</p>
                <small>{n.time}</small>
              </div>

              <button
                className="close-btn"
                onClick={() => removeNotification(n.id)}
              >
                ✕
              </button>

            </div>
          ))}

        </div>

        {/* FOOTER */}
        <div className="modal-footer">
          <button onClick={onClose}>Close</button>
          <button className="btn-primary-custom">
            Mark All as Read
          </button>
        </div>

      </div>
    </div>
  );
}

export default NotificationsModal;