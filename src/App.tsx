import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RoleSelection from './pages/RoleSelection';
import Login from './pages/Login';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './pages/Dashboard';
import DataManagement from './pages/DataManagement';
import Reports from './pages/Reports';
import NewReport from './pages/NewReport';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RoleSelection />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard/:role" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="data" element={<DataManagement />} />
          <Route path="reports" element={<Reports />} />
          <Route path="new-report" element={<NewReport />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;