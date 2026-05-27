import React, { useState } from "react";

function ResetPasswordModal({ show, onClose }) {
  const [form, setForm] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  const [errors, setErrors] = useState({});

  if (!show) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let err = {};

    if (!form.current) {
      err.current = "Current password required";
    }

    if (!form.newPass) {
      err.newPass = "New password required";
    } else if (form.newPass.length < 8) {
      err.newPass = "Password must be at least 8 characters";
    }

    if (!form.confirm) {
      err.confirm = "Confirm password required";
    } else if (form.newPass !== form.confirm) {
      err.confirm = "Passwords do not match";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      alert("Password Updated Successfully 🔥");
      onClose();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="reset-modal">

        <h2>Reset Password</h2>

        <input
          type="password"
          name="current"
          placeholder="Current Password"
          value={form.current}
          onChange={handleChange}
        />
        {errors.current && <p className="error">{errors.current}</p>}

        <input
          type="password"
          name="newPass"
          placeholder="New Password"
          value={form.newPass}
          onChange={handleChange}
        />
        {errors.newPass && <p className="error">{errors.newPass}</p>}

        <input
          type="password"
          name="confirm"
          placeholder="Confirm Password"
          value={form.confirm}
          onChange={handleChange}
        />
        {errors.confirm && <p className="error">{errors.confirm}</p>}

        <button onClick={handleSubmit}>
          Update Password
        </button>

      </div>
    </div>
  );
}

export default ResetPasswordModal;
