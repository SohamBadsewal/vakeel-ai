import PageHeader from '@/components/PageHeader'

export default function LawyerCasesPage() {
  return (
    <>
      <PageHeader title="Active Cases" breadcrumb="Cases" />
      <div className="card" style={{ marginTop: 'var(--space-6)', textAlign: 'center', padding: 'var(--space-12)' }}>
        <h3 className="heading-section">Case Files Workspace</h3>
      </div>
    </>
  )
}
