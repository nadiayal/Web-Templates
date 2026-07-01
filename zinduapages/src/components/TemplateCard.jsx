import { motion } from 'framer-motion'

// ============================================================
// TEMPLATE CARD — Thumbnail in the gallery grid.
// Shows icon on colored gradient, name, and description.
// ============================================================

export default function TemplateCard({ template, isSelected, onClick }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      style={{
        background: 'white', borderRadius: '12px', overflow: 'hidden',
        border: isSelected ? '2px solid #1e3a8a' : '1px solid #e5e7eb',
        boxShadow: isSelected ? '0 8px 30px rgba(0,0,0,0.1)' : '0 1px 3px rgba(0,0,0,0.04)',
        cursor: 'pointer', transition: 'all 0.2s',
      }}
    >
      {/* Gradient preview area with icon */}
      <div style={{
        height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: template.gradient,
      }}>
        <span style={{ fontSize: '40px', opacity: 0.6 }}>{template.icon}</span>
      </div>
      {/* Card info */}
      <div style={{ padding: '16px' }}>
        <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '4px', color: '#111827' }}>{template.name}</h3>
        <p style={{ fontSize: '13px', color: '#6b7280', lineHeight: 1.4 }}>{template.description}</p>
      </div>
    </motion.div>
  )
}