import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// 1. Import the Google Provider wrapper
import { GoogleOAuthProvider } from '@react-oauth/google'

// 2. Paste your Google Client ID here from Step 1
const GOOGLE_CLIENT_ID = "920324219416-cm9v1bpfqv8903ud630d2kr68jldrsbi.apps.googleusercontent.com";

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 3. Wrap your App component inside the provider */}
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  </StrictMode>,
)