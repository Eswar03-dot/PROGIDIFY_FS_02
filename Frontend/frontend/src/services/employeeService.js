import axios from "axios";

const API_URL = "http://localhost:5000/api/employees";

export const getEmployees = () => axios.get(API_URL);

export const createEmployee = (employee) =>
  axios.post(API_URL, employee);

export const getEmployeeById = (id) =>
  axios.get(`http://localhost:5000/api/employees/${id}`);

export const updateEmployee = (id, employee) =>
  axios.put(`http://localhost:5000/api/employees/${id}`, employee);
export const deleteEmployee = (id) =>
  axios.delete(`${API_URL}/${id}`);