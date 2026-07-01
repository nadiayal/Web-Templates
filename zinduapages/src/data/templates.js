import ProductLaunch from '../components/templates/ProductLaunch'
import ServiceSignup from '../components/templates/ServiceSignup'

// ============================================================
// TEMPLATES — Each has an id, name, icon, description, and component.
// Templates without a component show a "Coming Soon" placeholder
// with starter code available.
// ============================================================

export const TEMPLATES = [
  {
    id: 'product',
    name: 'Product Launch',
    icon: '🚀',
    description: 'Hero, features grid, pricing, CTAs. For launching a SaaS product or app.',
    component: ProductLaunch,
    gradient: 'linear-gradient(135deg, #eff6ff, #faf5ff)',
  },
  {
    id: 'service',
    name: 'Service Signup',
    icon: '🤝',
    description: 'Value prop, how-it-works, contact form. For consulting or agency services.',
    component: ServiceSignup,
    gradient: 'linear-gradient(135deg, #f0fdf4, #fefce8)',
  },
  {
    id: 'brand',
    name: 'Brand Story',
    icon: '✨',
    description: 'Mission, team, values. For company About pages.',
    component: null,
    gradient: 'linear-gradient(135deg, #faf5ff, #fdf2f8)',
  },
  {
    id: 'coming',
    name: 'Coming Soon',
    icon: '⏳',
    description: 'Countdown, email capture, social links. For pre-launch hype.',
    component: null,
    gradient: 'linear-gradient(135deg, #111827, #1f2937)',
  },
  {
    id: 'portfolio',
    name: 'Portfolio Showcase',
    icon: '🎨',
    description: 'Project grid, case studies, testimonials. For creative work.',
    component: null,
    gradient: 'linear-gradient(135deg, #fff7ed, #fef2f2)',
  },
  {
    id: 'pricing',
    name: 'Pricing Page',
    icon: '💎',
    description: 'Tier comparison, feature tables, FAQ. For SaaS pricing.',
    component: null,
    gradient: 'linear-gradient(135deg, #ecfeff, #f0f9ff)',
  },
]