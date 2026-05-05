import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import './Dashboard.css';

const reports = [
  { center: 'Lafto Center', submittedDate: 'Nov 12, 2026', status: 'Approved' },
  { center: 'Jemo Center', submittedDate: 'Nov 13, 2026', status: 'Pending' },
  { center: 'Kality Center', submittedDate: '--', status: 'Missing' },
  { center: 'Saris Center', submittedDate: 'Nov 14, 2026', status: 'Approved' },
];

export function ReportStatus() {
  const getStatusBadge = (status) => {
    switch(status) {
      case 'Approved':
        return <span className="badge badge-success">Approved</span>;
      case 'Pending':
        return <span className="badge badge-warning">Pending</span>;
      case 'Missing':
        return <span className="badge badge-error">Missing</span>;
      default:
        return null;
    }
  };

  return (
    <div className="card table-card">
      <div className="card-header">
        <h2 className="card-title">Weekly Report Status (የሪፖርት ሁኔታ)</h2>
      </div>
      
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Center Name</th>
              <th>Date Submitted</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((row, idx) => (
              <tr key={idx}>
                <td className="font-medium">{row.center}</td>
                <td>{row.submittedDate}</td>
                <td>{getStatusBadge(row.status)}</td>
                <td>
                  <button className="btn-icon">
                    <span className="sr-only">View</span>
                    &rarr;
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
