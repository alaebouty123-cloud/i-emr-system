import { Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from './components/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuth } from './context/AuthContext'
import AIAssistant from './pages/AIAssistant'
import Analyses from './pages/Analyses'
import Appointments from './pages/Appointments'
import Consultations from './pages/Consultations'
import Dashboard from './pages/Dashboard'
import Doctors from './pages/Doctors'
import Landing from './pages/Landing'
import Login from './pages/Login'
import MedicalHistory from './pages/MedicalHistory'
import Patients from './pages/Patients'
import Prescriptions from './pages/Prescriptions'
import Help from './pages/Help'
import Register from './pages/Register'

function HomeRedirect() {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-sky-200 border-t-sky-600" />
      </div>
    )
  }
  return user ? <Navigate to="/dashboard" replace /> : <Landing />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/patients" element={<ProtectedRoute roles={['admin', 'doctor']}><Patients /></ProtectedRoute>} />
        <Route path="/doctors" element={<ProtectedRoute roles={['admin']}><Doctors /></ProtectedRoute>} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/consultations" element={<Consultations />} />
        <Route path="/prescriptions" element={<Prescriptions />} />
        <Route path="/analyses" element={<Analyses />} />
        <Route path="/ai-assistant" element={<ProtectedRoute roles={['doctor']}><AIAssistant /></ProtectedRoute>} />
        <Route path="/medical-history" element={<ProtectedRoute roles={['patient']}><MedicalHistory /></ProtectedRoute>} />
        <Route path="/help" element={<Help />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
