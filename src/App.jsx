import { Routes, Route } from 'react-router-dom';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { BranchReports } from './pages/BranchReports';
import { ApprovalsInbox } from './pages/ApprovalsInbox';
import { MeetingManager } from './pages/MeetingManager';
import { FileArchive } from './pages/FileArchive';

function App() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/reports" element={<BranchReports />} />
        <Route path="/approvals" element={<ApprovalsInbox />} />
        <Route path="/meetings" element={<MeetingManager />} />
        <Route path="/archive" element={<FileArchive />} />
      </Routes>
    </DashboardLayout>
  );
}

export default App;
