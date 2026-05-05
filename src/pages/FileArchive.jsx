import { Folder, FileText, Database, HardDrive, Download } from 'lucide-react';

export function FileArchive() {
  return (
    <>
      <header className="mb-lg">
        <h1 className="text-3xl font-bold text-primary mb-xs">File Archive</h1>
        <p className="text-on-surface-variant">የሰነድ መዝገብ ቤት (Secure Archive)</p>
      </header>

      <div className="dashboard-grid grid-cols-3">
        <div className="card stat-card" style={{ cursor: 'pointer' }}>
          <div className="stat-icon">
            <Database size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-title">የአስተዳደር መመሪያዎች</h3>
            <p className="stat-subtitle">Administrative Guidelines</p>
          </div>
        </div>

        <div className="card stat-card" style={{ cursor: 'pointer' }}>
          <div className="stat-icon">
            <FileText size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-title">ክብ መግለጫዎች</h3>
            <p className="stat-subtitle">Circulars</p>
          </div>
        </div>

        <div className="card stat-card" style={{ cursor: 'pointer' }}>
          <div className="stat-icon">
            <Folder size={24} />
          </div>
          <div className="stat-content">
            <h3 className="stat-title">የአሠራር መዝገቦች</h3>
            <p className="stat-subtitle">Operational Records</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content-grid" style={{ marginTop: 'var(--spacing-lg)' }}>
        <div className="main-col">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">የቅርብ ጊዜ ሰነዶች (Recent Files)</h2>
            </div>
            
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>የፋይል ስም (File Name)</th>
                    <th>መጠን (Size)</th>
                    <th>እርምጃ (Action)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-medium" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FileText size={18} className="text-primary" />
                      Circular_2023_Financial_Review.pdf
                    </td>
                    <td className="text-on-surface-variant">2.4 MB</td>
                    <td><button className="btn-icon"><Download size={18} /></button></td>
                  </tr>
                  <tr>
                    <td className="font-medium" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FileText size={18} className="text-primary" />
                      Operational_Workflow_V2.docx
                    </td>
                    <td className="text-on-surface-variant">842 KB</td>
                    <td><button className="btn-icon"><Download size={18} /></button></td>
                  </tr>
                  <tr>
                    <td className="font-medium" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FileText size={18} className="text-primary" />
                      South_Addis_Staff_Attendance.xlsx
                    </td>
                    <td className="text-on-surface-variant">1.1 MB</td>
                    <td><button className="btn-icon"><Download size={18} /></button></td>
                  </tr>
                  <tr>
                    <td className="font-medium" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FileText size={18} className="text-primary" />
                      Building_Security_Protocol_2024.pdf
                    </td>
                    <td className="text-on-surface-variant">4.7 MB</td>
                    <td><button className="btn-icon"><Download size={18} /></button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="side-col">
          <div className="card">
            <div className="card-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
              <HardDrive size={24} className="text-primary" />
              <h2 className="card-title">Storage Status</h2>
            </div>
            <div style={{ padding: 'var(--spacing-md) 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-xs)' }}>
                <span className="font-bold">45.2 GB Used</span>
                <span className="text-on-surface-variant">100 GB Total</span>
              </div>
              <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--color-surface-dim)', borderRadius: 'var(--radius-pill)', overflow: 'hidden' }}>
                <div style={{ width: '45.2%', height: '100%', backgroundColor: 'var(--color-primary)' }}></div>
              </div>
              <p className="text-on-surface-variant" style={{ marginTop: 'var(--spacing-md)', fontSize: '0.875rem' }}>
                © 2024 MAHIBERE KIDUSAN SOUTH ADDIS ABABA OFFICE - SECURE CLOUD STORAGE
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
