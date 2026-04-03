'use client'

import { useState } from 'react'
import PageHeader from '@/components/PageHeader'

export default function RightsPage() {
  const [openSection, setOpenSection] = useState(null)

  const rightsDirectories = [
    {
      category: 'Fundamental Rights',
      items: [
        {
          id: 'right-to-life',
          title: 'Right to Life and Personal Liberty',
          basis: 'Article 21 — Constitution of India',
          explanation: 'No person shall be deprived of his life or personal liberty except according to procedure established by law. This is the absolute core of fundamental rights and has been expanded by courts to include the right to a dignified life, clean environment, privacy, and speedy trial.',
          action: 'File a writ petition in the High Court (Article 226) or Supreme Court (Article 32) if your life or liberty is unconstitutionally threatened.'
        },
        {
          id: 'right-to-equality',
          title: 'Right to Equality',
          basis: 'Article 14-18 — Constitution of India',
          explanation: 'The State shall not deny any person equality before the law or equal protection of laws. It prohibits discrimination on grounds of religion, race, caste, sex, or place of birth.',
          action: 'If discriminated against by the State or a public body, you can seek judicial review to strike down the discriminatory action.'
        }
      ]
    },
    {
      category: 'Consumer Rights',
      items: [
        {
          id: 'right-to-information',
          title: 'Right to be Informed',
          basis: 'Consumer Protection Act, 2019',
          explanation: 'You have the right to be informed about the quality, quantity, potency, purity, standard, and price of goods, products or services, to protect against unfair trade practices.',
          action: 'File a complaint with the District Consumer Disputes Redressal Commission if a seller misled you or sold defective goods.'
        }
      ]
    },
    {
      category: 'Tenant Rights',
      items: [
        {
          id: 'protection-against-eviction',
          title: 'Protection Against Arbitrary Eviction',
          basis: 'Rent Control Act & Section 106 TPA',
          explanation: 'A landlord cannot forcefully or illegally evict a renting tenant. They must follow the due procedure, including giving proper notice period and citing valid grounds (like non-payment of rent or personal necessity) as per state laws.',
          action: 'If unlawfully evicted or threatened, file an injunction suit in civil court or approach the Rent Controller under applicable state rent laws.'
        }
      ]
    }
  ]

  const toggleSection = (id) => {
    setOpenSection(openSection === id ? null : id)
  }

  return (
    <>
      <PageHeader title="Know Your Rights" />

      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-10)' }}>
        {rightsDirectories.map((dir, idx) => (
          <div key={idx}>
            <h2 className="heading-section" style={{ marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--border-subtle)', paddingBottom: 'var(--space-2)' }}>
              {dir.category}
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {dir.items.map((item) => {
                const isOpen = openSection === item.id;
                return (
                  <div key={item.id} className="accordion-item">
                    <button 
                      className="accordion-trigger" 
                      onClick={() => toggleSection(item.id)}
                      data-open={isOpen}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span>{item.title}</span>
                        <span className="label-mono-muted" style={{ textTransform: 'none' }}>{item.basis}</span>
                      </div>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </button>
                    
                    {isOpen && (
                      <div className="accordion-content">
                        <div style={{ marginBottom: 'var(--space-4)', color: 'var(--text-primary)' }}>
                          <strong>Plain Language Explanation:</strong><br />
                          {item.explanation}
                        </div>
                        <div style={{ background: 'var(--bg-elevated)', padding: 'var(--space-4)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--accent-gold)' }}>
                          <strong>What to do if violated:</strong><br />
                          {item.action}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
