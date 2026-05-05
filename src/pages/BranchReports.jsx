import { FileEdit, UserPlus, Receipt, Gavel, Users, FileText } from 'lucide-react';

export function BranchReports() {
  return (
    <>
      <header className="mb-lg">
        <h1 className="text-3xl font-bold text-primary mb-xs">Branch Reports</h1>
        <p className="text-on-surface-variant">የቅርንጫፍ ሪፖርቶች</p>
      </header>

      <div className="dashboard-grid grid-cols-3">
        <div className="card stat-card" style={{ cursor: 'pointer' }}>
          <div className="stat-icon">
            <FileEdit size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-title">ወቅታዊ የሪፖርት ማቅረቢያ ቅፅ</h3>
            <p className="stat-subtitle">Current Report Submission Form</p>
          </div>
        </div>
        
        <div className="card stat-card" style={{ cursor: 'pointer' }}>
          <div className="stat-icon">
            <UserPlus size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-title">የአስተማሪ እና የአሰልጣኝ ጥያቄ ማቅረቢያ</h3>
            <p className="stat-subtitle">Teacher/Trainer Request</p>
          </div>
        </div>

        <div className="card stat-card" style={{ cursor: 'pointer' }}>
          <div className="stat-icon">
            <Receipt size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-title">የበጀት እና የፋይናንስ ጥያቄ ማቅረቢያ</h3>
            <p className="stat-subtitle">Budget/Finance Request</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content-grid" style={{ marginTop: 'var(--spacing-lg)' }}>
        <div className="main-col">
          <div className="card">
            <div className="card-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
              <Gavel size={24} className="text-primary" />
              <h2 className="card-title">የአስተዳደር ፈቃድ ጥያቄዎች (Admin Permission Requests)</h2>
            </div>
            <div className="requests-list">
              <div className="request-item">
                <div className="request-icon text-warning"><FileText size={20} /></div>
                <div className="request-content">
                  <h4 className="request-title">ልዩ ጉባኤ ፈቃድ</h4>
                  <p className="request-desc">ለህዳር 12 የሚደረግ ታላቅ ጉባኤ...</p>
                </div>
              </div>
              <div className="request-item">
                <div className="request-icon text-warning"><FileText size={20} /></div>
                <div className="request-content">
                  <h4 className="request-title">የሰንበት ትምህርት ቤት ጉብኝት</h4>
                  <p className="request-desc">ወደ ደብረ ሊባኖስ የሚደረግ መንፈሳዊ ጉዞ</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="side-col">
          <div className="card">
            <div className="card-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
              <Users size={24} className="text-primary" />
              <h2 className="card-title">የጥያቄዎች ሁኔታ (Request Status)</h2>
            </div>
            <div className="requests-list">
              <div className="request-item">
                <div className="request-content">
                  <h4 className="request-title">መሰረተ ሃይማኖት (አስተማሪ)</h4>
                  <p className="request-desc">መለያ ቁጥር: #TR-882</p>
                </div>
                <span className="badge badge-warning">Pending</span>
              </div>
              <div className="request-item">
                <div className="request-content">
                  <h4 className="request-title">ሰሚናር (በጀት)</h4>
                  <p className="request-desc">መለያ ቁጥር: #BQ-441</p>
                </div>
                <span className="badge badge-success">Approved</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
