'use client'

import { useState } from 'react'
import PageHeader from '@/components/PageHeader'

export default function PetitionWorkspace() {
  const [content, setContent] = useState('')
  const [score, setScore] = useState(0)

  // Calculate a fake quality score mapping to length + keywords
  const handleContentChange = (e) => {
    const text = e.target.value
    setContent(text)
    
    let baseScore = Math.min((text.length / 500) * 40, 40)
    if (text.includes('Article 226') || text.includes('Section 138')) baseScore += 20
    if (text.includes('prays that') || text.includes('relief')) baseScore += 20
    if (text.includes('jurisdiction') || text.includes('limitation')) baseScore += 20
    
    setScore(Math.min(Math.round(baseScore), 100))
  }

  return (
    <>
      <PageHeader title="Petition Drafting Workspace" breadcrumb="Drafting" />
      
      <div style={{ display: 'flex', gap: 'var(--space-6)', height: 'calc(100vh - 180px)', marginTop: 'var(--space-4)' }}>
        
        {/* Editor Left */}
        <div className="card" style={{ flex: 0.5, display: 'flex', flexDirection: 'column', padding: '0', overflow: 'hidden' }}>
          
          <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-elevated)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="label-mono">INPUT PARAMETERS</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>QUALITY SCORE</span>
              <div className="progress-bar" style={{ width: '100px' }}>
                <div className="progress-bar-fill progress-bar-fill--gold" style={{ width: `${score}%` }} />
              </div>
              <span className="label-mono-sm">{score}/100</span>
            </div>
          </div>

          <div style={{ flex: 1, padding: 'var(--space-6)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div className="input-group">
              <label>Case Title</label>
              <input type="text" className="input" placeholder="e.g. Ramesh Kumar v. State" />
            </div>
            
            <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
              <div className="input-group" style={{ flex: 1 }}>
                <label>Court</label>
                <input type="text" className="input" placeholder="e.g. High Court of Delhi" />
              </div>
              <div className="input-group" style={{ flex: 1 }}>
                <label>Key Sections Cited</label>
                <input type="text" className="input" placeholder="e.g. Sec 138 NI Act" />
              </div>
            </div>

            <div className="input-group" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <label>Facts & Arguments</label>
              <textarea 
                className="input" 
                style={{ flex: 1, minHeight: '200px' }} 
                placeholder="Draft your main arguments here. The AI will score your petition in real-time based on structural compliance and argument strength."
                value={content}
                onChange={handleContentChange}
              />
            </div>
          </div>
        </div>

        {/* Live Preview Right */}
        <div className="card" style={{ flex: 0.5, display: 'flex', flexDirection: 'column', padding: '0', overflow: 'hidden', background: 'var(--bg-surface)' }}>
          <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="label-mono">LIVE PREVIEW</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn--ghost btn--sm" style={{ padding: '4px 8px', fontSize: '11px' }}>DOWNLOAD</button>
            </div>
          </div>

          <div style={{ flex: 1, padding: 'var(--space-8)', overflowY: 'auto', fontFamily: 'var(--font-mono)', fontSize: '13px', lineHeight: '1.8' }}>
            {content.length > 0 ? (
              <div style={{ whiteSpace: 'pre-wrap' }}>{content}</div>
            ) : (
              <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '100px', fontFamily: 'var(--font-body)' }}>
                Begin drafting on the left to see the live formatted preview.
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* AI Suggestions Floating Panel */}
      {content.length > 30 && score < 80 && (
        <div style={{ position: 'fixed', bottom: '24px', right: '48px', width: '320px', background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', boxShadow: '0 10px 40px rgba(0,0,0,0.5)', zIndex: 100 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
            <span className="label-mono-sm" style={{ color: 'var(--accent-gold)' }}>AI SUGGESTION</span>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-primary)', marginBottom: 'var(--space-3)' }}>
            Consider citing <strong style={{ color: 'var(--accent-gold)' }}>Section 482 CrPC</strong> here to bolster the inherent jurisdiction argument.
          </p>
          <button className="btn--ghost btn--sm" style={{ width: '100%', fontSize: '12px' }}>Apply Suggestion</button>
        </div>
      )}
    </>
  )
}
