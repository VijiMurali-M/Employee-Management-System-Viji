import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/sidebar';
import Addemployee from './pages/addemployee';
import Employeelist from './pages/employeelist';
import Editemployee from './pages/editemployee';
import Dashboard from "./pages/dashboard";

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex">
        <Sidebar />
        <div className="flex-grow-1 p-4" style={{ minHeight: '100vh', background: '#f6f9fc' }}>
          <Routes>
           
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/addemployee" element={<Addemployee />} />
            <Route path="/employeelist" element={<Employeelist />} />
            <Route path="/editemployee/:id" element={<Editemployee />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
