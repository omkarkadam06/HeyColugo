import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Onboarding from './pages/Onboarding';
import ScheduleTest from './pages/ScheduleTest';
import Dashboard from './pages/Dashboard'; // Import your new beautiful Dashboard component!

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. Login Route (Starting point) */}
        <Route path="/" element={<Register />} />
        
        {/* 2. Onboarding Flow */}
        <Route path="/onboarding" element={<Onboarding />} />

        {/* 3. The New Full-Page Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
          {/* 3. The New Full-Page Dashboard */}
        <Route path="/register" element={<Register />} />

<Route path="/tests" element={<ScheduleTest />} />
        {/* Catch-all: If your Onboarding code still uses navigate('/app'), this safely redirects it to the dashboard */}
        <Route path="/app" element={<Navigate to="/dashboard" replace />} />
        
        {/* Catch-all for unknown URLs */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}