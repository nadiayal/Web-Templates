// ============================================================
// PRODUCT LAUNCH TEMPLATE
// Hero with headline, feature grid, CTAs.
// Best for: SaaS products, apps, digital tools.
// ============================================================

export default function ProductLaunch() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      {/* Navigation bar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', background: 'white', borderBottom: '1px solid #e5e7eb' }}>
        <span style={{ fontWeight: 700, fontSize: '20px', color: '#1e3a8a' }}>Mwenda<span style={{ color: '#7c3aed' }}>Soft</span></span>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <a href="#" style={{ color: '#6b7280', textDecoration: 'none', fontSize: '14px' }}>Features</a>
          <a href="#" style={{ color: '#6b7280', textDecoration: 'none', fontSize: '14px' }}>Pricing</a>
          <a href="#" style={{ color: '#6b7280', textDecoration: 'none', fontSize: '14px' }}>Docs</a>
          <button style={{ padding: '8px 20px', background: '#1e3a8a', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}>Get Started</button>
        </div>
      </nav>

      {/* Hero section */}
      <div style={{ textAlign: 'center', padding: '80px 24px', background: 'linear-gradient(135deg, #eff6ff 0%, #faf5ff 100%)' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 800, color: '#111827', margin: '0 0 16px', letterSpacing: '-1px' }}>Build Faster with<br />Precision Engineering</h1>
        <p style={{ fontSize: '18px', color: '#6b7280', maxWidth: '500px', margin: '0 auto 32px', lineHeight: 1.6 }}>Custom software, AI solutions, and data analytics — built with mathematical rigor and delivered with reliability.</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button style={{ padding: '14px 32px', background: '#1e3a8a', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 600, fontSize: '16px', cursor: 'pointer' }}>Start Your Project</button>
          <button style={{ padding: '14px 32px', background: 'white', color: '#1e3a8a', border: '2px solid #1e3a8a', borderRadius: '10px', fontWeight: 600, fontSize: '16px', cursor: 'pointer' }}>View Portfolio</button>
        </div>
      </div>

      {/* Features grid */}
      <div style={{ padding: '80px 24px', maxWidth: '1000px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '30px', fontWeight: 700, marginBottom: '48px' }}>Why MwendaSoft</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
          {[
            { icon: '⚡', title: 'Fast Delivery', desc: 'Most projects delivered in 2-8 weeks with regular client updates.' },
            { icon: '🎯', title: 'Precision Focus', desc: 'Mathematical models drive every architecture decision we make.' },
            { icon: '🔒', title: 'Enterprise Security', desc: 'Bank-grade encryption and comprehensive audit logging built in.' },
          ].map((f, i) => (
            <div key={i} style={{ padding: '24px', background: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>{f.icon}</div>
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>{f.title}</h3>
              <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: 1.5 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background: '#111827', color: '#9ca3af', textAlign: 'center', padding: '24px', fontSize: '14px' }}>
        © 2026 MwendaSoft. Precision Engineering. Reliable Results.
      </footer>
    </div>
  )
}