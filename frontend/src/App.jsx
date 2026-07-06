import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyOtp from './pages/VerifyOtp';
import Onboarding from './pages/Onboarding';
import UserLayout from './components/UserLayout'; // The new layout file!
import Dashboard from './pages/Dashboard';
import ScheduleTest from './pages/ScheduleTest'; // The 7-step test scheduler
import TestPaper from './pages/TestPaper'; 
import ResultPage from './pages/ResultPage'; 

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
  <Route path="/testspaper" element={<TestPaper />} />
        {/* EVERYTHING INSIDE THIS BLOCK WILL HAVE THE SIDEBAR! */}
        <Route element={<UserLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tests" element={<ScheduleTest />} />
            {/* <Route path="/testspaper" element={<TestPaper />} /> */}
              <Route path="/resultpage" element={<ResultPage />} />
          {/* Add future pages here! */}
          {/* <Route path="/journey" element={<JourneyPage />} /> */}
          {/* <Route path="/insights" element={<InsightsPage />} /> */}
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}