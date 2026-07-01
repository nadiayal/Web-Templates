// ============================================================
// SERVICE SIGNUP TEMPLATE
// Value prop, step-by-step process, contact form.
// Best for: Consulting, agencies, professional services.
// ============================================================

export default function ServiceSignup() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      {/* Navigation bar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', background: 'white', borderBottom: '1px solid #e5e7eb' }}>
        <span style={{ fontWeight: 700, fontSize: '20px', color: '#1e3a8a' }}>Mwenda<span style={{ color: '#7c3aed' }}>Soft</span></span>
        <button style={{ padding: '8px 20px', background: '#1e3a8a', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}>Contact Us</button>
      </nav>

      {/* Hero + process + form */}
      <div style={{ padding: '80px 24px', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
        <h1 style={{ fontSize: '42px', fontWeight: 800, color: '#111827', margin: '0 0 16px' }}>Let's Build Something Great</h1>
        <p style={{ fontSize: '18px', color: '#6b7280', maxWidth: '550px', margin: '0 auto 48px', lineHeight: 1.6 }}>From web apps to AI systems, our team delivers precision software engineering tailored to your business.</p>

        {/* Process steps */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginBottom: '48px', textAlign: 'left' }}>
          {[
            { step: '01', title: 'Discovery', desc: 'We learn your business, goals, and requirements.' },
            { step: '02', title: 'Proposal', desc: 'Detailed scope, timeline, and investment plan.' },
            { step: '03', title: 'Development', desc: 'Agile build with weekly demos and feedback.' },
            { step: '04', title: 'Launch', desc: 'Testing, deployment, and ongoing support.' },
          ].map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: '28px', fontWeight: 800, color: '#7c3aed', marginBottom: '8px' }}>{s.step}</div>
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '6px' }}>{s.title}</h3>
              <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: 1.5 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Contact form */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '32px', border: '1px solid #e5e7eb', maxWidth: '500px', margin: '0 auto' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '20px' }}>Start Your Project</h3>
          <input placeholder="Your Name" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db', marginBottom: '12px', fontSize: '14px', boxSizing: 'border-box' }} />
          <input placeholder="Email Address" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db', marginBottom: '12px', fontSize: '14px', boxSizing: 'border-box' }} />
          <textarea placeholder="Tell us about your project" rows={3} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db', marginBottom: '16px', fontSize: '14px', boxSizing: 'border-box', resize: 'vertical' }} />
          <button style={{ width: '100%', padding: '14px', background: '#1e3a8a', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 600, fontSize: '16px', cursor: 'pointer' }}>Send Inquiry</button>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background: '#111827', color: '#9ca3af', textAlign: 'center', padding: '24px', fontSize: '14px' }}>
        © 2026 MwendaSoft. Precision Engineering. Reliable Results.
      </footer>
    </div>
  )
}