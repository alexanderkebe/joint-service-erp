import { Inbox, CheckCircle, XCircle } from 'lucide-react';

export function ApprovalsInbox() {
  return (
    <>
      <header className="mb-lg">
        <h1 className="text-3xl font-bold text-primary mb-xs">Approvals Inbox</h1>
        <p className="text-on-surface-variant">የማጽደቂያ ገቢ መልዕክቶች</p>
      </header>

      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="card-header" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
          <Inbox size={24} className="text-primary" />
          <h2 className="card-title">የጥያቄ ግምገማ (Under Review: #RQ-8821)</h2>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          <div>
            <h3 className="font-bold text-primary mb-xs">የጥያቄው ዝርዝር (Request Details)</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 'var(--spacing-sm)', borderBottom: '1px solid var(--color-surface-dim)', paddingBottom: 'var(--spacing-sm)' }}>
              <div className="text-on-surface-variant font-bold">አመልካች (Applicant)</div>
              <div>ዲያቆን ተስፋዬ ብርሃኑ</div>
              
              <div className="text-on-surface-variant font-bold">የጥያቄ ዓይነት (Type)</div>
              <div>የመምህራን ምደባ (Teacher Assignment)</div>
              
              <div className="text-on-surface-variant font-bold">ቅርንጫፍ (Branch)</div>
              <div>መካኒሳ ማዕከል</div>
              
              <div className="text-on-surface-variant font-bold">ቀን (Submitted Date)</div>
              <div>ጥቅምት 14, 2016</div>
            </div>
            
            <div style={{ paddingTop: 'var(--spacing-md)' }}>
              <div className="text-on-surface-variant font-bold mb-xs">መግለጫ (Description)</div>
              <p style={{ background: 'var(--color-surface)', padding: 'var(--spacing-md)', borderRadius: 'var(--radius-sm)' }}>
                "ለመካኒሳ ማዕከል አዲስ የመምህራን ምደባ እንዲከናወንልን ጥያቄ እናቀርባለን። ይህ ጥያቄ የመጣው በመምህራን እጥረት ምክንያት ክፍተቶች ስላሉ ነው። ቀሲስ ግርማ ወልዴ በቂ ልምድ ስላላቸው እንዲመደቡልን እንጠይቃለን።"
              </p>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--color-outline-variant)', paddingTop: 'var(--spacing-md)' }}>
            <h3 className="font-bold text-primary mb-xs">የውሳኔ መስጫ ቅጽ (Decision Form)</h3>
            <p className="text-on-surface-variant mb-md">This feedback will be shared with the branch administrator.</p>
            
            <textarea 
              style={{ width: '100%', minHeight: '100px', padding: 'var(--spacing-sm)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-outline)', marginBottom: 'var(--spacing-md)' }} 
              placeholder="Enter your feedback or reasoning here..."
            />
            
            <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
              <button className="btn" style={{ background: 'var(--color-primary)', color: 'var(--color-surface-bright)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={18} /> Approve
              </button>
              <button className="btn" style={{ background: 'var(--color-tertiary)', color: 'var(--color-surface-bright)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <XCircle size={18} /> Reject
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
