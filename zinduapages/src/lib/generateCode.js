// ============================================================
// CODE GENERATOR — Creates a starter React component
// with MwendaSoft branding for any template type.
// ============================================================

export function generateTemplateCode(templateId) {
  return `// Landing Page Template — ${templateId}
// Copy this component into your project and customize.

import React from 'react'

export default function LandingPage() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      {/* Navigation */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', 
        alignItems: 'center', padding: '16px 32px', background: 'white', 
        borderBottom: '1px solid #e5e7eb' }}>
        <span style={{ fontWeight: 700, fontSize: '20px', color: '#1e3a8a' }}>
          Mwenda<span style={{ color: '#7c3aed' }}>Soft</span>
        </span>
        <button style={{ padding: '8px 20px', background: '#1e3a8a', 
          color: 'white', border: 'none', borderRadius: '8px', 
          fontWeight: 600, cursor: 'pointer' }}>
          Get Started
        </button>
      </nav>

      {/* Hero Section — customize your headline and CTA */}
      <div style={{ textAlign: 'center', padding: '80px 24px', 
        background: 'linear-gradient(135deg, #eff6ff 0%, #faf5ff 100%)' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 800, margin: '0 0 16px' }}>
          Your Headline Here
        </h1>
        <p style={{ fontSize: '18px', color: '#6b7280', maxWidth: '500px', 
          margin: '0 auto 32px' }}>
          Your value proposition — explain what you do and why it matters.
        </p>
        <button style={{ padding: '14px 32px', background: '#1e3a8a', 
          color: 'white', border: 'none', borderRadius: '10px', 
          fontWeight: 600, fontSize: '16px', cursor: 'pointer' }}>
          Primary CTA
        </button>
      </div>

      {/* Add more sections here — features, testimonials, pricing, etc. */}

      {/* Footer */}
      <footer style={{ background: '#111827', color: '#9ca3af', 
        textAlign: 'center', padding: '24px', fontSize: '14px' }}>
        © 2026 Your Company. All rights reserved.
      </footer>
    </div>
  )
}`
}