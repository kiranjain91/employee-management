// frontend/src/components/EmployeeDetails.js
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API } from "../api.jsx";
import "./Employee.css"; // ✅ Import CSS

export default function EmployeeDetails() {
  const { id } = useParams();
  const [emp, setEmp] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await API.get(`/${id}`);
        setEmp(res.data);
      } catch (error) {
        console.error("Error fetching employee details:", error);
      }
    };
    fetchEmployee();
  }, [id]);

  if (!emp) return <p className="loading">Loading...</p>;

  return (
    <div className="employee-details-container">
      <h2>{emp.name}</h2>
      <p>
        <strong>Email:</strong> {emp.email}
      </p>
      <p>
        <strong>Position:</strong> {emp.position}
      </p>
      {emp.image && (
        <img
          src={emp.image}
          alt={emp.name}
          className="employee-image"
        />
      )}
      <Link to="/">
        <button className="btn-secondary">Back to List</button>
      </Link>
    </div>
  );
}
