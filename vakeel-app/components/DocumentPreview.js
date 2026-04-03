import styles from '@/app/agent.module.css'

export default function DocumentPreview({ documentContent }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(documentContent)
    alert('Document copied to clipboard!')
  }

  return (
    <div className={styles.rightPanel}>
      <div className={styles.docPreview}>
        <div className={styles.docHeader}>
          <span className="label-mono-sm">DRAFT LEGAL NOTICE</span>
          <div className={styles.docActions}>
            <button className="btn--ghost btn--sm" style={{ padding: '6px 12px', fontSize: '11px' }} onClick={handleCopy}>COPY</button>
            <button className="btn--ghost btn--sm" style={{ padding: '6px 12px', fontSize: '11px' }}>DOWNLOAD PDF</button>
            <button className="btn--primary btn--sm" style={{ padding: '6px 12px', fontSize: '11px' }}>EDIT</button>
          </div>
        </div>
        
        <div className={styles.docContent}>
          {documentContent ? (
            documentContent
          ) : (
             <div className={styles.emptyDoc}>
               <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
               </svg>
               <p>Your drafted document will appear here dynamically as the agent generates it.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  )
}
