// simple express + mysql backend (lowercase filenames)
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

// update these credentials if your mysql has a password
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'emp'
});

// connect to mysql
db.connect((err) => {
  if (err) {
    console.error('❌ mysql connection error:', err);
    process.exit(1);
  }
  console.log('✅ mysql connected');
});

// get all employees
app.get('/employees', (req, res) => {
  db.query('SELECT * FROM employee', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// get single employee by id
app.get('/employees/:id', (req, res) => {
  const id = req.params.id;
  db.query('SELECT * FROM employee WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length) return res.status(404).json({ message: 'not found' });
    res.json(results[0]);
  });
});

// add employee
app.post('/employees', (req, res) => {
  const { employeeid, name, position, salary, department, project, type, status } = req.body;
  const sql = `INSERT INTO employee
    (employeeid, name, position, salary, department, project, type, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
  db.query(sql, [employeeid, name, position, salary, department, project, type, status], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'employee added', id: result.insertId });
  });
});

// update employee
app.put('/employees/:id', (req, res) => {
  const id = req.params.id;
  const { employeeid, name, position, salary, department, project, type, status } = req.body;
  const sql = `UPDATE employee SET
     employeeid=?, name=?, position=?, salary=?, department=?, project=?, type=?, status=?
     WHERE id=?`;
  db.query(sql, [employeeid, name, position, salary, department, project, type, status, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'employee updated' });
  });
});

// delete employee
app.delete('/employees/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM employee WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'employee deleted' });
  });
});

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 server running on port ${PORT}`));
