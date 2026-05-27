import React from "react";

function ProfileModal({ show, onClose }) {
  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="profile-modal">

        {/* HEADER */}
        <div className="profile-header text-center">
          <img
            src="https://ui-avatars.com/api/?name=Mayuri+Tarle&background=4f46e5&color=fff&size=120"
            className="profile-avatar"
          />

          <h4>Mayuri Tarle</h4>
          <p>Super Administrator</p>
          <span className="status-badge status-active">Active</span>
        </div>

        {/* FORM */}
        <div className="profile-body">

          <div className="row g-3">

            <div className="col-md-6">
              <label>Full Name</label>
              <input className="form-control" value="Mayuri Tarle" />
            </div>

            <div className="col-md-6">
              <label>Email Address</label>
              <input className="form-control" value="mayuri@technokraft.com" />
            </div>

            <div className="col-md-6">
              <label>Phone</label>
              <input className="form-control" value="+91 9876543210" />
            </div>

            <div className="col-md-6">
              <label>Department</label>
              <input className="form-control" value="Administration" />
            </div>

            <div className="col-md-6">
              <label>Role</label>
              <input className="form-control" value="Super Admin" />
            </div>

            <div className="col-md-6">
              <label>Join Date</label>
              <input className="form-control" value="15-01-2023" />
            </div>

            <div className="col-12">
              <label>Bio</label>
              <textarea className="form-control">
                Experienced administrator with 5+ years...
              </textarea>
            </div>

          </div>
        </div>

        {/* FOOTER */}
        <div className="profile-footer">
          <button className="btn btn-light" onClick={onClose}>
            Cancel
          </button>

          <button className="btn btn-primary-custom">
            ✔ Save Changes
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProfileModal;