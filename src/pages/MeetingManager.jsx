import { CalendarDays, Clock, Plus, History } from 'lucide-react';

export function MeetingManager() {
  return (
    <>
      <header className="mb-lg">
        <h1 className="text-3xl font-bold text-primary mb-xs">Meeting Manager</h1>
        <p className="text-on-surface-variant">የስብሰባ እና አጀንዳ አስተዳደር</p>
      </header>

      <div className="dashboard-grid grid-cols-3">
        <div className="card stat-card" style={{ cursor: 'pointer' }}>
          <div className="stat-icon">
            <Plus size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-title">ፈጣን የስብሰባ ምዝገባ</h3>
            <p className="stat-subtitle">Quick Meeting Creation</p>
          </div>
        </div>

        <div className="card stat-card" style={{ cursor: 'pointer' }}>
          <div className="stat-icon">
            <CalendarDays size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-title">የመጪ ስብሰባዎች ካላንደር</h3>
            <p className="stat-subtitle">Upcoming Meetings Calendar</p>
          </div>
        </div>

        <div className="card stat-card" style={{ cursor: 'pointer' }}>
          <div className="stat-icon">
            <History size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-title">ያለፉ ስብሰባዎች ቃለ-ጉባኤ</h3>
            <p className="stat-subtitle">Past Meetings Minutes</p>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 'var(--spacing-lg)' }}>
        <div className="card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
            <Clock size={24} className="text-primary" />
            <h2 className="card-title">የስብሰባ ዝርዝር (Meeting Schedule)</h2>
          </div>
          <button className="btn" style={{ background: 'var(--color-primary)', color: 'white' }}>+ አዲስ ስብሰባ (New)</button>
        </div>
        <p className="text-on-surface-variant mb-md">መጪ ስብሰባዎችን ያስተዳድሩ እና አዳዲስ ስብሰባዎችን ይፍጠሩ።</p>

        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>ርዕስ (Title)</th>
                <th>ቀን (Date)</th>
                <th>ሰዓት (Time)</th>
                <th>ቦታ (Location)</th>
                <th>ሁኔታ (Status)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-medium">የአመራሮች ወርሃዊ ግምገማ</td>
                <td>ህዳር 15, 2016</td>
                <td>08:00 LT</td>
                <td>ዋናው አዳራሽ</td>
                <td><span className="badge badge-warning">Upcoming</span></td>
              </tr>
              <tr>
                <td className="font-medium">የበጀት እቅድ ክለሳ</td>
                <td>ህዳር 18, 2016</td>
                <td>04:00 LT</td>
                <td>ስብሰባ ክፍል 2</td>
                <td><span className="badge badge-warning">Upcoming</span></td>
              </tr>
              <tr>
                <td className="font-medium">የአገልጋዮች ስልጠና</td>
                <td>ህዳር 10, 2016</td>
                <td>09:00 LT</td>
                <td>አዳራሽ ቢ</td>
                <td><span className="badge badge-success">Completed</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
