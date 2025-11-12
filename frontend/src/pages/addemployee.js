import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Addemployee() {
  const [employeeid, setEmployeeid] = useState('');
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [salary, setSalary] = useState('');
  const [department, setDepartment] = useState('');
  const [project, setProject] = useState('');
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newEmployee = {
      employeeid,
      name,
      position,
      salary,
      department,
      project,
      type,
      status,
    };

    try {
      await axios.post('http://localhost:5000/employees', newEmployee);
      alert('Employee added successfully!');
      navigate('/employeelist');
    } catch (error) {
      console.error('Error adding employee:', error);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="container mt-4" style={{ marginLeft: 10 }}>
      <div className="card shadow-sm p-4" style={{ borderRadius: 12 }}>
        <h4 className="text-primary mb-4 text-center">➕ Add Employee</h4>
        <form onSubmit={handleSubmit}>
          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">Employee ID</label>
              <input
                type="text"
                className="form-control"
                value={employeeid}
                onChange={(e) => setEmployeeid(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Position</label>
              <input
                type="text"
                className="form-control"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Salary</label>
              <input
                type="number"
                className="form-control"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Department</label>
              <input
                type="text"
                className="form-control"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Project</label>
              <input
                type="text"
                className="form-control"
                value={project}
                onChange={(e) => setProject(e.target.value)}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Type</label>
              <input
                type="text"
                className="form-control"
                value={type}
                onChange={(e) => setType(e.target.value)}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Status</label>
              <input
                type="text"
                className="form-control"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              />
            </div>
          </div>

          <div className="text-center mt-3">
            <button
              type="submit"
              className="btn btn-primary px-5"
              style={{
                borderRadius: '10px',
                backgroundColor: '#3b82f6',
                borderColor: '#3b82f6',
              }}
            >
              Save Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Addemployee;
