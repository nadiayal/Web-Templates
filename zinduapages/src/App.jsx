import { useState } from 'react'
import DashboardHeader from './components/DashboardHeader'
import TemplateCard from './components/TemplateCard'
import TemplatePreview from './components/TemplatePreview'
import CodeBlock from './components/CodeBlock'
import { TEMPLATES } from './data/templates'
import { generateTemplateCode } from './lib/generateCode'

// ============================================================
// ZINDUAPAGES — Landing Page Template Gallery
// Browse templates, preview live, and copy code.
// ============================================================

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState('product')
  const [showCode, setShowCode] = useState(false)

  const activeTemplate = TEMPLATES.find(t => t.id === selectedTemplate)
  const templateCode = generateTemplateCode(selectedTemplate)

  return (
    <div style={{ minHeight: '100vh', fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column' }}>
      <DashboardHeader showCode={showCode} onToggleCode={() => setShowCode(!showCode)} />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px', flex: 1, width: '100%', boxSizing: 'border-box' }}>
        
        {/* Template Gallery Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          {TEMPLATES.map(template => (
            <TemplateCard
              key={template.id}
              template={template}
              isSelected={selectedTemplate === template.id}
              onClick={() => { setSelectedTemplate(template.id); setShowCode(false) }}
            />
          ))}
        </div>

        {/* Live Preview or Coming Soon */}
        {activeTemplate && (
          <TemplatePreview
            template={activeTemplate}
            onViewCode={() => setShowCode(true)}
          />
        )}

        {/* Code Block */}
        {showCode && (
          <CodeBlock code={templateCode} templateName={activeTemplate?.name || 'Template'} />
        )}

        {/* Footer */}
        <footer style={{ marginTop: '48px', padding: '24px 0', borderTop: '1px solid #e5e7eb', textAlign: 'center' }}>
          <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
            <a href="https://mwendasoft.com" style={{ color: '#1e3a8a', textDecoration: 'none', fontWeight: 500 }}>MwendaSoft</a>
            {' '}— Precision Engineering. Reliable Results.
          </p>
          <p style={{ fontSize: '13px', color: '#9ca3af', margin: '4px 0 0' }}>
            <a href="https://mwendasoft.com/support" style={{ color: '#9ca3af', textDecoration: 'underline' }}>Support the developers</a>
          </p>
        </footer>
      </main>
    </div>
  )
}

export default App