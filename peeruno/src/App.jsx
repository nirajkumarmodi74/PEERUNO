import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import LandingPage from './components/LandingPage'
import { AuthProvider } from './context/AuthProvider'
import { ProtectedRoute, PublicRoute } from './components/AuthRoutes'
import OnboardingPage from './pages/OnboardingPages'
import {
  AuthPage,
  ConversationPage,
  DashboardPage,
  EditProfilePage,
  ExplorePage,
  HelpPage,
  MatchesPage,
  MessagesPage,
  NotificationsPage,
  ProfilePage,
  PublicProfilePage,
  RequestDetailsPage,
  RequestsPage,
  SavedPage,
  SchedulePage,
  SendRequestPage,
  SessionDetailsPage,
  SessionFeedbackPage,
  SessionsPage,
  SettingsPage,
  SkillsPage,
} from './pages/PeerunoPages'
import './App.css'
import './styles/platform.css'
import './styles/toasts.css'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          closeOnClick
          pauseOnHover
          newestOnTop
          limit={3}
          theme="light"
        />
        <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<PublicRoute><AuthPage mode="signup" /></PublicRoute>} />
        <Route path="/login" element={<PublicRoute><AuthPage mode="login" /></PublicRoute>} />
        <Route path="/forgot-password" element={<PublicRoute><AuthPage mode="forgot" /></PublicRoute>} />
        <Route path="/reset-password" element={<PublicRoute><AuthPage mode="reset" /></PublicRoute>} />
        <Route path="/onboarding" element={<ProtectedRoute><Navigate to="/onboarding/welcome" replace /></ProtectedRoute>} />
        <Route path="/onboarding/:step" element={<ProtectedRoute><OnboardingPage /></ProtectedRoute>} />

        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/matches" element={<ProtectedRoute><MatchesPage /></ProtectedRoute>} />
        <Route path="/skills" element={<ProtectedRoute><SkillsPage /></ProtectedRoute>} />
        <Route path="/saved" element={<ProtectedRoute><SavedPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="/profile/edit" element={<ProtectedRoute><EditProfilePage /></ProtectedRoute>} />
        <Route path="/profiles/:username" element={<PublicProfilePage />} />
        <Route path="/requests" element={<ProtectedRoute><RequestsPage /></ProtectedRoute>} />
        <Route path="/requests/r1" element={<ProtectedRoute><RequestDetailsPage /></ProtectedRoute>} />
        <Route path="/requests/:requestId" element={<ProtectedRoute><RequestDetailsPage /></ProtectedRoute>} />
        <Route path="/requests/new/:username" element={<ProtectedRoute><SendRequestPage /></ProtectedRoute>} />
        <Route path="/messages" element={<ProtectedRoute><MessagesPage /></ProtectedRoute>} />
        <Route path="/messages/:conversationId" element={<ProtectedRoute><ConversationPage /></ProtectedRoute>} />
        <Route path="/sessions" element={<ProtectedRoute><SessionsPage /></ProtectedRoute>} />
        <Route path="/sessions/new/:connectionId" element={<ProtectedRoute><SchedulePage /></ProtectedRoute>} />
        <Route path="/sessions/:sessionId" element={<ProtectedRoute><SessionDetailsPage /></ProtectedRoute>} />
        <Route path="/session-feedback" element={<ProtectedRoute><SessionFeedbackPage /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
        <Route path="/help" element={<ProtectedRoute><HelpPage /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
