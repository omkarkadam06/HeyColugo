


// import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import VerifyOtp from './pages/VerifyOtp';
// import Onboarding from './pages/Onboarding';
// import UserLayout from './components/UserLayout'; // The new layout file!
// import Dashboard from './pages/Dashboard';
// import ScheduleTest from './pages/ScheduleTest'; // The 7-step test scheduler
// import TestPaper from './pages/TestPaper'; 
// import ResultPage from './pages/ResultPage';

// import Explore from './pages/Explore';

// import PrivacyPolicy from './pages/PrivacyPolicy'; 
// import TermsOfService from './pages/TermsOfService'; 
// import DataDeletion from './pages/DataDeletion'; 
// import MyProfile from './pages/MyProfile'; 
// import ForgotPassword from './pages/ForgotPassword';


// // 👇 1. SMART REDIRECTOR: Acts as a traffic cop for the base URL 👇
// const RootRedirect = () => {
//   const token = localStorage.getItem('token');
//   // If they have a token, send them to the Dashboard. Otherwise, send them to Login.
//   return token ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />;
// };

// export default function App() {
//   return (
//     <HashRouter>
//       <Routes>
//         {/* 👇 2. Map the base URL to the Smart Redirector */}
//         <Route path="/" element={<RootRedirect />} />
        
//         {/* 👇 3. Explicitly define the /login route (This was missing!) */}
//         <Route path="/login" element={<Login />} />
//          <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
//             <Route path="/TermsOfService" element={<TermsOfService />} />
//              <Route path="/DataDeletion" element={<DataDeletion />} />
         
//         <Route path="/register" element={<Register />} />
//         <Route path="/verify-otp" element={<VerifyOtp />} />
//         <Route path="/onboarding" element={<Onboarding />} />
//         <Route path="/testspaper" element={<TestPaper />} />

//         <Route path="/explore" element={<Explore />} />

//         <Route path="/forgot-password" element={<ForgotPassword />} />
        
//         {/* EVERYTHING INSIDE THIS BLOCK WILL HAVE THE SIDEBAR! */}
//         <Route element={<UserLayout />}>
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/tests" element={<ScheduleTest />} />
//           <Route path="/resultpage" element={<ResultPage />} />
//             <Route path="/MyProfile" element={<MyProfile />} />
//           {/* Add future pages here! */}
//           {/* <Route path="/journey" element={<JourneyPage />} /> */}
//           {/* <Route path="/insights" element={<InsightsPage />} /> */}
//         </Route>

//         {/* 4. Fallback for broken links */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </HashRouter>
//   );
// }




// New Added UI


// import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import VerifyOtp from './pages/VerifyOtp';
// import Onboarding from './pages/Onboarding';
// import UserLayout from './components/UserLayout';
// import ParentLayout from './components/ParentLayout'; // 👇 NEW IMPORT
// import Dashboard from './pages/Dashboard';
// import ParentDashboard from './pages/ParentDashboard'; // 👇 NEW IMPORT
// import ScheduleTest from './pages/ScheduleTest'; 
// import TestPaper from './pages/TestPaper'; 
// import ResultPage from './pages/ResultPage';
// import Explore from './pages/Explore';
// import PrivacyPolicy from './pages/PrivacyPolicy'; 
// import TermsOfService from './pages/TermsOfService'; 
// import DataDeletion from './pages/DataDeletion'; 
// import MyProfile from './pages/MyProfile'; 
// import ParentProfile from './pages/ParentProfile'; 
// import ForgotPassword from './pages/ForgotPassword';
// import MyTree from './pages/MyTree';
// const RootRedirect = () => {
//   const token = localStorage.getItem('token');
//   const user = JSON.parse(localStorage.getItem('user') || '{}');
  
//   if (!token) return <Navigate to="/login" replace />;
  
//   // Basic routing logic to send parents and students to their respective dashboards
//   if (user.role === 'parent') return <Navigate to="/parent/dashboard" replace />;
//   return <Navigate to="/dashboard" replace />;
// };

// export default function App() {
//   return (
//     <HashRouter>
//       <Routes>
//         <Route path="/" element={<RootRedirect />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
//         <Route path="/TermsOfService" element={<TermsOfService />} />
//         <Route path="/DataDeletion" element={<DataDeletion />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/verify-otp" element={<VerifyOtp />} />
//         <Route path="/onboarding" element={<Onboarding />} />
//         <Route path="/testspaper" element={<TestPaper />} />
//         <Route path="/explore" element={<Explore />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
        
//         {/* STUDENT ROUTES */}
//         <Route element={<UserLayout />}>
//           <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/MyTree" element={<MyTree />} />
//           <Route path="/tests" element={<ScheduleTest />} />
//           <Route path="/resultpage" element={<ResultPage />} />
//           <Route path="/MyProfile" element={<MyProfile />} />
//         </Route>

//         {/* 👇 PARENT ROUTES */}
//         <Route element={<ParentLayout />}>
//           <Route path="/parent/dashboard" element={<ParentDashboard />} />
//           <Route path="/parent/parentprofile" element={<ParentProfile />} />
//           {/* Add future parent pages here (e.g., /parent/wellbeing) */}
//         </Route>
        

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </HashRouter>
//   );
// }



// New   

import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyOtp from './pages/VerifyOtp';
import Onboarding from './pages/Onboarding';
import UserLayout from './components/UserLayout';
import ParentLayout from './components/ParentLayout'; 
import TeacherLayout from './components/TeacherLayout'; // 🌟 NEW IMPORT
import Dashboard from './pages/Dashboard';
import ParentDashboard from './pages/ParentDashboard'; 
import TeacherDashboard from './pages/TeacherDashboard'; // 🌟 NEW IMPORT
import ScheduleTest from './pages/ScheduleTest'; 
import TestPaper from './pages/TestPaper'; 
import ResultPage from './pages/ResultPage';
import Explore from './pages/Explore';
import PrivacyPolicy from './pages/PrivacyPolicy'; 
import TermsOfService from './pages/TermsOfService'; 
import DataDeletion from './pages/DataDeletion'; 
import MyProfile from './pages/MyProfile'; 
import ParentProfile from './pages/ParentProfile'; 
import ForgotPassword from './pages/ForgotPassword';
import MyTree from './pages/MyTree';

const RootRedirect = () => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  if (!token) return <Navigate to="/login" replace />;
  
  // 🌟 Route users to their respective dashboards based on role
  if (user.role === 'parent') return <Navigate to="/parent/dashboard" replace />;
  if (user.role === 'teacher') return <Navigate to="/teacher/dashboard" replace />;
  
  return <Navigate to="/dashboard" replace />;
};

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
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
        
        {/* STUDENT ROUTES */}
        <Route element={<UserLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/MyTree" element={<MyTree />} />
          <Route path="/tests" element={<ScheduleTest />} />
          <Route path="/resultpage" element={<ResultPage />} />
          <Route path="/MyProfile" element={<MyProfile />} />
        </Route>

        {/* PARENT ROUTES */}
        <Route element={<ParentLayout />}>
          <Route path="/parent/dashboard" element={<ParentDashboard />} />
          <Route path="/parent/parentprofile" element={<ParentProfile />} />
        </Route>
        
        {/* 🌟 TEACHER ROUTES */}
        <Route element={<TeacherLayout />}>
          <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
          {/* Add future teacher pages here like /teacher/classes, /teacher/tests */}
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}