// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import VerifyOtp from './pages/VerifyOtp';
// import Onboarding from './pages/Onboarding';
// import UserLayout from './components/UserLayout'; // The new layout file!
// import Dashboard from './pages/Dashboard';
// import ScheduleTest from './pages/ScheduleTest'; // The 7-step test scheduler
// import TestPaper from './pages/TestPaper'; 
// import ResultPage from './pages/ResultPage'; 

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/onboarding" element={<Onboarding />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/verify-otp" element={<VerifyOtp />} />
//   <Route path="/testspaper" element={<TestPaper />} />
//         {/* EVERYTHING INSIDE THIS BLOCK WILL HAVE THE SIDEBAR! */}
//         <Route element={<UserLayout />}>
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/tests" element={<ScheduleTest />} />
//             {/* <Route path="/testspaper" element={<TestPaper />} /> */}
//               <Route path="/resultpage" element={<ResultPage />} />
//           {/* Add future pages here! */}
//           {/* <Route path="/journey" element={<JourneyPage />} /> */}
//           {/* <Route path="/insights" element={<InsightsPage />} /> */}
//         </Route>

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }


import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyOtp from './pages/VerifyOtp';
import Onboarding from './pages/Onboarding';
import UserLayout from './components/UserLayout'; // The new layout file!
import Dashboard from './pages/Dashboard';
import ScheduleTest from './pages/ScheduleTest'; // The 7-step test scheduler
import TestPaper from './pages/TestPaper'; 
import ResultPage from './pages/ResultPage';

import Explore from './pages/Explore';

import PrivacyPolicy from './pages/PrivacyPolicy'; 
import TermsOfService from './pages/TermsOfService'; 
import DataDeletion from './pages/DataDeletion'; 
import MyProfile from './pages/MyProfile'; 
import ForgotPassword from './pages/ForgotPassword';


// 👇 1. SMART REDIRECTOR: Acts as a traffic cop for the base URL 👇
const RootRedirect = () => {
  const token = localStorage.getItem('token');
  // If they have a token, send them to the Dashboard. Otherwise, send them to Login.
  return token ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <HashRouter>
      <Routes>
        {/* 👇 2. Map the base URL to the Smart Redirector */}
        <Route path="/" element={<RootRedirect />} />
        
        {/* 👇 3. Explicitly define the /login route (This was missing!) */}
        <Route path="/login" element={<Login />} />
         <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
            <Route path="/TermsOfService" element={<TermsOfService />} />
             <Route path="/DataDeletion" element={<DataDeletion />} />
         
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/testspaper" element={<TestPaper />} />

        <Route path="/explore" element={<Explore />} />

        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* EVERYTHING INSIDE THIS BLOCK WILL HAVE THE SIDEBAR! */}
        <Route element={<UserLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tests" element={<ScheduleTest />} />
          <Route path="/resultpage" element={<ResultPage />} />
            <Route path="/MyProfile" element={<MyProfile />} />
          {/* Add future pages here! */}
          {/* <Route path="/journey" element={<JourneyPage />} /> */}
          {/* <Route path="/insights" element={<InsightsPage />} /> */}
        </Route>

        {/* 4. Fallback for broken links */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}