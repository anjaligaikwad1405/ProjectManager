import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AddProject from './pages/AddProject';
import ProjectStatus from './pages/ProjectStatus';
import GuideApproval from './pages/GuideApproval';

function App() {
  const [userRole, setUserRole] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login setUserRole={setUserRole} />} />
        
        <Route 
          path="/dashboard" 
          element={userRole ? <Dashboard userRole={userRole} /> : <Navigate to="/" />} 
        />
        
        <Route 
          path="/add-project" 
          element={userRole === 'student' ? <AddProject userRole={userRole} /> : <Navigate to="/" />} 
        />
        
        <Route 
          path="/project/:id" 
          element={userRole ? <ProjectStatus userRole={userRole} /> : <Navigate to="/" />} 
        />
        
        <Route 
          path="/guide-approval" 
          element={userRole === 'guide' ? <GuideApproval userRole={userRole} /> : <Navigate to="/" />} 
        />
      </Routes>
    </Router>
  );
}

export default App;