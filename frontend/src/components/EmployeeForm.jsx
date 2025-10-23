// frontend/src/components/EmployeeForm.js
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API } from "../api.jsx";
import "./Employee.css"; // ✅ Import CSS

export default function EmployeeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", position: "" });
  const [image, setImage] = useState(null);

  useEffect(() => {
    if (id) {
      const fetchEmployee = async () => {
        const res = await API.get(`/${id}`);
        setForm({
          name: res.data.name,
          email: res.data.email,
          position: res.data.position,
        });
      };
      fetchEmployee();
    }
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleFileChange = (e) => setImage(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("position", form.position);
    if (image) formData.append("image", image);

    if (id) await API.put(`/${id}`, formData);
    else await API.post("/", formData);

    navigate("/");
  };

  return (
    <div className="employee-form-container">
      <h2>{id ? "Edit Employee" : "Add Employee"}</h2>
      <form className="employee-form" onSubmit={handleSubmit}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          required
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <input
          name="position"
          value={form.position}
          onChange={handleChange}
          placeholder="Position"
          required
        />
        <input type="file" onChange={handleFileChange} />
        <button type="submit" className="btn-primary">
          {id ? "Update" : "Add"} Employee
        </button>
      </form>
    </div>
  );
}
