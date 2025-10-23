// frontend/src/components/EmployeeList.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API } from "../api.jsx";
import "./Employee.css"; // ✅ Import CSS

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 5;

  const fetchEmployees = async (p = 1, s = "") => {
    try {
      const res = await API.get(`/?page=${p}&limit=${limit}&search=${s}`);
      setEmployees(res.data.employees);
      setPage(p);
      setTotalPages(Math.ceil(res.data.total / limit));
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this employee?")) {
      await API.delete(`/${id}`);
      fetchEmployees(page, search);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchEmployees(1, search);
  };

  return (
    <div className="employee-list-container">
      <h2>Employees</h2>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="btn-secondary">
          Search
        </button>
        <Link to="/add">
          <button type="button" className="btn-primary">
            + Add Employee
          </button>
        </Link>
      </form>

      <div className="employee-list">
        {employees.map((emp) => (
          <div key={emp._id} className="employee-card">
            <div className="employee-info">
              <Link to={`/employee/${emp._id}`} className="employee-name">
                {emp.name}
              </Link>
              <p>{emp.position}</p>
            </div>
            <div className="employee-actions">
              <Link to={`/edit/${emp._id}`}>
                <button className="btn-edit">Edit</button>
              </Link>
              <button className="btn-delete" onClick={() => handleDelete(emp._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            className={`page-btn ${page === i + 1 ? "active" : ""}`}
            onClick={() => fetchEmployees(i + 1, search)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
