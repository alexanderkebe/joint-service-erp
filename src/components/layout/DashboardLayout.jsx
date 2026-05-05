import { Sidebar } from './Sidebar';
import './DashboardLayout.css';

export function DashboardLayout({ children }) {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        <div className="content-container">
          {children}
        </div>
      </main>
    </div>
  );
}
