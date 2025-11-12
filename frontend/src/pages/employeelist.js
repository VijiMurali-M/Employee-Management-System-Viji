import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Employeelist() {
  const [list, setList] = useState([]);

  const load = async () => {
    try {
      const res = await axios.get('http://localhost:5000/employees');
      setList(res.data);
    } catch (err) {
      console.error(err);
      alert('error loading employees');
    }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('delete this employee?')) return;
    try {
      await axios.delete(`http://localhost:5000/employees/${id}`);
      load();
    } catch (err) {
      console.error(err);
      alert('delete failed');
    }
  };

  return (
    <div className="container" style={{ marginLeft: 10 }}>
      <div className="card shadow-sm p-3" style={{ borderRadius: 12 }}>
        <h4 className="text-primary mb-3">EMPLOYEE LIST</h4>
        <div className="table-responsive">
          <table className="table align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>employeeid</th>
                <th>name</th>
                <th>position</th>
                <th>department</th>
                <th>project</th>
                <th>type</th>
                <th>status</th>
                <th>salary</th>
                <th>actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map((e) => (
                <tr key={e.id}>
                  <td>{e.id}</td>
                  <td>{e.employeeid}</td>
                  <td>{e.name}</td>
                  <td>{e.position}</td>
                  <td>{e.department}</td>
                  <td>{e.project}</td>
                  <td>{e.type}</td>
                  <td>{e.status}</td>
                  <td>₹{e.salary}</td>
                  <td>
                    <Link className="btn btn-sm btn-outline-primary me-2" to={`/editemployee/${e.id}`}>edit</Link>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(e.id)}>delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && <p className="text-center text-muted">no employees found</p>}
        </div>
      </div>
    </div>
  );
}

export default Employeelist;
