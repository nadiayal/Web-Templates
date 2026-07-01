// ============================================================
// CODE BLOCK — Displays generated component code
// with dark theme, template name, and copy button.
// ============================================================

export default function CodeBlock({ code, templateName }) {
  return (
    <div style={{ background: '#1e293b', borderRadius: '12px', padding: '20px', overflow: 'auto', marginBottom: '24px' }}>
      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
        <span style={{ color: '#94a3b8', fontSize: '13px' }}>{templateName} — React Component</span>
        <button
          onClick={() => navigator.clipboard.writeText(code)}
          style={{ padding: '6px 14px', background: '#334155', color: 'white', border: 'none', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' }}
        >
          Copy Code
        </button>
      </div>
      {/* Code */}
      <pre style={{ color: '#e2e8f0', fontSize: '13px', fontFamily: 'monospace', margin: 0, whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
        {code}
      </pre>
    </div>
  )
}