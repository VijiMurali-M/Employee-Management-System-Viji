import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div
      style={{
        width: 240,
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #e6f0ff, #cfe6ff)',
        padding: '24px',
      }}
    >
      <h4 className="text-primary text-center mb-4">RS-TECH</h4>
      <ul className="nav flex-column">

        <li className="nav-item mb-3 text-center">
          <Link
            to="/dashboard"
            className="btn btn-outline-primary w-100"
            style={{
              borderRadius: '10px',
              fontWeight: '500',
              textTransform: 'capitalize',
            }}
          >
            dashboard
          </Link>
        </li>

        <li className="nav-item mb-3 text-center">
          <Link
            to="/addemployee"
            className="btn btn-primary w-100"
            style={{
              borderRadius: '10px',
              fontWeight: '500',
              backgroundColor: '#3b82f6',
              borderColor: '#3b82f6',
              textTransform: 'capitalize',
            }}
          >
            ➕ add employee
          </Link>
        </li>

        <li className="nav-item text-center">
          <Link
            to="/employeelist"
            className="btn btn-outline-primary w-100"
            style={{
              borderRadius: '10px',
              fontWeight: '500',
              textTransform: 'capitalize',
            }}
          >
            📋 employee list
          </Link>
        </li>
        
      </ul>
    </div>
  );
}

export default Sidebar;
