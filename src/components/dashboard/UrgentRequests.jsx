import { AlertCircle } from 'lucide-react';
import './Dashboard.css';

const requests = [
  {
    title: 'Teacher Assignment',
    description: 'Jemo center requires 2 volunteer teachers for advanced hagiography.',
    status: 'urgent'
  },
  {
    title: 'Seminar Permission',
    description: 'Kality center requesting youth seminar for Nov 15th.',
    status: 'pending'
  },
  {
    title: 'Textbook Requisition',
    description: 'Saris center requested 50 additional Liturgy books.',
    status: 'pending'
  }
];

export function UrgentRequests() {
  return (
    <div className="card requests-card">
      <div className="card-header">
        <h2 className="card-title">Urgent Requests (አጣዳፊ ጥያቄዎች)</h2>
      </div>
      
      <div className="requests-list">
        {requests.map((request, index) => (
          <div key={index} className="request-item">
            <div className={`request-icon ${request.status === 'urgent' ? 'text-error' : 'text-warning'}`}>
              <AlertCircle size={20} />
            </div>
            <div className="request-content">
              <h4 className="request-title">{request.title}</h4>
              <p className="request-desc">{request.description}</p>
            </div>
            <div className="request-action">
              <button className="btn btn-outline">Review</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
