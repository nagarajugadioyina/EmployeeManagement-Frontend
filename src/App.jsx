import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "https://employeemanagement-backend-llqn.onrender.com/employees";

function App() {

  const [employees, setEmployees] = useState([]);

  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    gender: "",
    salary: ""
  });

  const [searchId, setSearchId] = useState("");

  const [isEditing, setIsEditing] = useState(false);

  // Get All Employees
  const getEmployees = async () => {
    try {
      const response = await axios.get(API_URL);
      setEmployees(response.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
      alert("Unable to fetch employees");
    }
  };

  useEffect(() => {
    getEmployees();
  }, []);

  // Handle Input Changes
  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  // Add Employee
  const addEmployee = async (e) => {
    e.preventDefault();

    try {
      await axios.post(API_URL, {
        ...employee,
        id: Number(employee.id),
        salary: Number(employee.salary)
      });

      alert("Employee Added Successfully");

      resetForm();
      getEmployees();

    } catch (error) {
      console.error(error);
      alert("Error adding employee");
    }
  };

  // Search Employee By ID
  const searchEmployee = async () => {

    if (!searchId) {
      alert("Please enter Employee ID");
      return;
    }

    try {
      const response = await axios.get(
        `${API_URL}/${searchId}`
      );

      setEmployees([response.data]);

    } catch (error) {
      alert("Employee Not Found");
    }
  };

  // Get All Employees Again
  const showAllEmployees = () => {
    setSearchId("");
    getEmployees();
  };

  // Edit Employee
  const editEmployee = (emp) => {

    setEmployee({
      id: emp.id,
      name: emp.name,
      gender: emp.gender,
      salary: emp.salary
    });

    setIsEditing(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Update Employee
  const updateEmployee = async (e) => {

    e.preventDefault();

    try {

      await axios.put(`${API_URL}/${employee.id}`, {
        ...employee,
        id: Number(employee.id),
        salary: Number(employee.salary)
      });

      alert("Employee Updated Successfully");

      resetForm();
      getEmployees();

    } catch (error) {
      console.error(error);
      alert("Error updating employee");
    }
  };

  // Delete Employee
  const deleteEmployee = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {

      await axios.delete(`${API_URL}/${id}`);

      alert("Employee Deleted Successfully");

      getEmployees();

    } catch (error) {
      console.error(error);
      alert("Error deleting employee");
    }
  };

  // Reset Form
  const resetForm = () => {

    setEmployee({
      id: "",
      name: "",
      gender: "",
      salary: ""
    });

    setIsEditing(false);
  };

  return (

    <div className="container">

      <h1>Employee Management System</h1>

      {/* Employee Form */}

      <div className="form-container">

        <h2>{isEditing ? "Update Employee" : "Add Employee"}</h2>

        <form onSubmit={isEditing ? updateEmployee : addEmployee}>

          <input
            type="number"
            name="id"
            placeholder="Employee ID"
            value={employee.id}
            onChange={handleChange}
            disabled={isEditing}
            required
          />

          <input
            type="text"
            name="name"
            placeholder="Employee Name"
            value={employee.name}
            onChange={handleChange}
            required
          />

          <select
            name="gender"
            value={employee.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option value="M">Male</option>
            <option value="F">Female</option>
          </select>

          <input
            type="number"
            name="salary"
            placeholder="Employee Salary"
            value={employee.salary}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
          />

          <button type="submit">
            {isEditing ? "Update Employee" : "Add Employee"}
          </button>

          {isEditing && (
            <button
              type="button"
              className="cancel-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}

        </form>

      </div>

      {/* Search Employee */}

      <div className="search-container">

        <h2>Search Employee</h2>

        <input
          type="number"
          placeholder="Enter Employee ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />

        <button onClick={searchEmployee}>
          Search
        </button>

        <button onClick={showAllEmployees}>
          Show All
        </button>

      </div>

      {/* Employee Table */}

      <div className="table-container">

        <h2>Employee List</h2>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Gender</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
    {employees.map((emp) => (
        <tr key={emp.id}>
            <td>{emp.id}</td>
            <td>{emp.name}</td>
            <td>{emp.gender}</td>
            <td>{emp.salary}</td>

            <td>
                <button onClick={() => editEmployee(emp)}>
                    Edit
                </button>

                <button onClick={() => deleteEmployee(emp.id)}>
                    Delete
                </button>
            </td>
        </tr>
    ))}
</tbody>

        </table>

      </div>

    </div>

  );
}

export default App;