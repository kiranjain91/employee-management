import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import EmployeeList from "./components/EmployeeList.jsx";
import EmployeeForm from "./components/EmployeeForm.jsx";
import EmployeeDetails from "./components/EmployeeDetails.jsx";

export default function App() {
  return (
    <div>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/">Employee List</Link> | <Link to="/add">Add Employee</Link>
      </nav>

      <Routes>
        <Route path="/" element={<EmployeeList />} />
        <Route path="/add" element={<EmployeeForm />} />
        <Route path="/employee/:id" element={<EmployeeDetails />} />
        <Route path="/edit/:id" element={<EmployeeForm />} />
      </Routes>
    </div>
  );
}
