import PageHeader from '@/components/PageHeader'

export default function LawyerSectionsPage() {
  return (
    <>
      <PageHeader title="Legal Sections Index" breadcrumb="Sections" />
      <div className="card" style={{ marginTop: 'var(--space-6)', textAlign: 'center', padding: 'var(--space-12)' }}>
        <h3 className="heading-section">Indian Penal Code / BNS Index</h3>
        <p className="body-lg" style={{ marginTop: 'var(--space-4)' }}>Interactive mapping of sections and acts.</p>
      </div>
    </>
  )
}
