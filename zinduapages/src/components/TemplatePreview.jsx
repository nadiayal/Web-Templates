// ============================================================
// TEMPLATE PREVIEW — Shows live preview or coming soon placeholder
// ============================================================

export default function TemplatePreview({ template, onViewCode }) {
  // If the template has a built component, render it live
  if (template.component) {
    return (
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px', color: '#374151' }}>
          Live Preview — {template.name}
        </h2>
        <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #e5e7eb', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <template.component />
        </div>
      </div>
    )
  }

  // Coming soon placeholder with starter code button
  return (
    <div style={{ textAlign: 'center', padding: '80px 24px', background: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', marginBottom: '24px' }}>
      <span style={{ fontSize: '48px' }}>{template.icon}</span>
      <h2 style={{ fontSize: '24px', fontWeight: 600, margin: '16px 0 8px' }}>{template.name}</h2>
      <p style={{ color: '#6b7280', marginBottom: '24px' }}>Template coming soon. The code skeleton is ready.</p>
      <button
        onClick={onViewCode}
        style={{ padding: '12px 24px', background: '#1e3a8a', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}
      >
        View Starter Code
      </button>
    </div>
  )
}