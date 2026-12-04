import { Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from './components/layout/DashboardLayout'
import Overview from './pages/Overview'
import Releases from './pages/Releases'
import FeatureFlags from './pages/FeatureFlags'
import RiskAnalyzer from './pages/RiskAnalyzer'
import Incidents from './pages/Incidents'
import Activity from './pages/Activity'

export default function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="releases" element={<Releases />} />
        <Route path="flags" element={<FeatureFlags />} />
        <Route path="risk-analyzer" element={<RiskAnalyzer />} />
        <Route path="incidents" element={<Incidents />} />
        <Route path="activity" element={<Activity />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
