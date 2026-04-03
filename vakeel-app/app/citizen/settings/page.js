import PageHeader from '@/components/PageHeader'

export default function CitizenSettingsPage() {
  return (
    <>
      <PageHeader title="Settings & Profile" breadcrumb="Settings" />
      <div className="card" style={{ marginTop: 'var(--space-6)', textAlign: 'center', padding: 'var(--space-12)' }}>
        <h3 className="heading-section">Citizen Profile</h3>
        <p className="body-lg" style={{ marginTop: 'var(--space-4)' }}>Manage your personal details and privacy controls.</p>
      </div>
    </>
  )
}
