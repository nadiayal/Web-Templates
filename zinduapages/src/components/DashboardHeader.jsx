// ============================================================
// HEADER — Title, subtitle, and code toggle button
// ============================================================

export default function DashboardHeader({ showCode, onToggleCode }) {
  return (
    <header style={{ background: 'white', borderBottom: '1px solid #e5e7eb', padding: '16px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, color: '#111827' }}>ZinduaPages</h1>
          <p style={{ fontSize: '14px', color: '#6b7280', margin: '4px 0 0' }}>Launch Better. Convert More.</p>
        </div>
        <button
          onClick={onToggleCode}
          style={{ padding: '8px 16px', background: '#111827', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', cursor: 'pointer' }}
        >
          {showCode ? 'Hide Code' : '📋 Get Code'}
        </button>
      </div>
    </header>
  )
}