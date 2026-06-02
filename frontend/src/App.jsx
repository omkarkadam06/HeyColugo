import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard'; // Import your new beautiful Dashboard component!

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. Login Route (Starting point) */}
        <Route path="/" element={<Login />} />
        
        {/* 2. Onboarding Flow */}
        <Route path="/onboarding" element={<Onboarding />} />

        {/* 3. The New Full-Page Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Catch-all: If your Onboarding code still uses navigate('/app'), this safely redirects it to the dashboard */}
        <Route path="/app" element={<Navigate to="/dashboard" replace />} />
        
        {/* Catch-all for unknown URLs */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}