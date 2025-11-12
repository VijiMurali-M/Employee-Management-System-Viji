import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function Editemployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    employeeid: '', name: '', position: '', salary: '', department: '', project: '', type: '', status: ''
  });

  useEffect(() => {
    axios.get(`http://localhost:5000/employees/${id}`)
      .then(res => setForm(res.data))
      .catch(err => { console.error(err); alert('load failed'); });
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/employees/${id}`, form);
      alert('employee updated');
      navigate('/employeelist');
    } catch (err) {
      console.error(err);
      alert('update failed');
    }
  };

  return (
    <div className="container" style={{ marginLeft: 260 }}>
      <div className="card shadow-sm p-4" style={{ borderRadius: 12 }}>
        <h4 className="text-primary mb-3">edit employee</h4>
        <form onSubmit={handleSubmit}>
          <div className="row">
            {Object.keys(form).map((key) => (
              <div className="col-md-6 mb-3" key={key}>
                <label className="form-label text-capitalize">{key.replace('_',' ')}</label>
                <input name={key} value={form[key] || ''} onChange={handleChange} className="form-control" style={{ borderRadius: 8 }}/>
              </div>
            ))}
          </div>
          <div className="mt-2 text-center">
            <button className="btn btn-primary" style={{ borderRadius: 10 }}>update employee</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Editemployee;
