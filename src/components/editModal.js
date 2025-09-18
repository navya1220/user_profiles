import React, { useState } from "react";
import "./editModal.css";

function EditModal({ user, onClose, onSave }) {
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    website: user.website,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...user, ...form });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Basic Modal</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
               <span className="required-star">*</span> Name:
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div className="form-group">
            <label>
              <span className="required-star">*</span> Email:
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div className="form-group">
            <label>
              <span className="required-star">*</span> Phone:
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div className="form-group">
            <label>
              <span className="required-star">*</span> Website:
              <input
                name="website"
                value={form.website}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit">OK</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditModal;
