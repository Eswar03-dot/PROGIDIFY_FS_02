import React, { useState } from "react";
import { createEmployee } from "../services/employeeService";
import { useNavigate } from "react-router-dom";

function AddEmployee() {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    employeeId: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: ""
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createEmployee(employee);

    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          name="employeeId"
          placeholder="Employee ID"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="firstName"
          placeholder="First Name"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="lastName"
          placeholder="Last Name"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="department"
          placeholder="Department"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="designation"
          placeholder="Designation"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="salary"
          placeholder="Salary"
          onChange={handleChange}
        />

        <button className="btn btn-success">
          Save Employee
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;