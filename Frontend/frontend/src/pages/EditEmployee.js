import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getEmployeeById,
  updateEmployee,
} from "../services/employeeService";

function EditEmployee() {
  const { id } = useParams();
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

  useEffect(() => {
    loadEmployee();
  }, []);

  const loadEmployee = async () => {
    const res = await getEmployeeById(id);
    setEmployee(res.data);
  };

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await updateEmployee(id, employee);

    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2>Edit Employee</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          name="employeeId"
          value={employee.employeeId}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="firstName"
          value={employee.firstName}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="lastName"
          value={employee.lastName}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="email"
          value={employee.email}
          onChange={handleChange}
        />

        <button className="btn btn-success">
          Update Employee
        </button>
      </form>
    </div>
  );
}

export default EditEmployee;