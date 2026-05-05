import { FileBarChart } from 'lucide-react';
import './Dashboard.css';

export function StatCard({ title, value, subtitle }) {
  return (
    <div className="card stat-card">
      <div className="stat-icon">
        <FileBarChart size={24} />
      </div>
      <div className="stat-content">
        <h3 className="stat-title">{title}</h3>
        <p className="stat-value">{value}</p>
        <p className="stat-subtitle">{subtitle}</p>
      </div>
    </div>
  );
}
