import { StatCard } from '../components/dashboard/StatCard';
import { UrgentRequests } from '../components/dashboard/UrgentRequests';
import { ReportStatus } from '../components/dashboard/ReportStatus';

export function Dashboard() {
  return (
    <>
      <header className="mb-lg">
        <h1 className="text-3xl font-bold text-primary mb-xs">የአስተዳዳሪ ዳሽቦርድ</h1>
        <p className="text-on-surface-variant">South Addis Ababa Coordination Office Overview</p>
      </header>

      <div className="dashboard-grid grid-cols-3">
        <StatCard 
          title="Lafto Branch"
          value="98%"
          subtitle="Report submission rate"
        />
        <StatCard 
          title="Jemo Branch"
          value="85%"
          subtitle="Report submission rate"
        />
        <StatCard 
          title="Saris Branch"
          value="100%"
          subtitle="Report submission rate"
        />
      </div>

      <div className="dashboard-content-grid">
        <div className="main-col">
          <ReportStatus />
        </div>
        <div className="side-col">
          <UrgentRequests />
        </div>
      </div>

      <footer className="footer-links">
        <a href="#">Privacy Policy</a>
        <a href="#">Administrative Terms</a>
      </footer>
    </>
  );
}
