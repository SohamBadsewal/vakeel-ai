import PageHeader from '@/components/PageHeader'

export default function LawyerSettingsPage() {
  return (
    <>
      <PageHeader title="Settings & Profile" breadcrumb="Settings" />
      <div className="card" style={{ marginTop: 'var(--space-6)', textAlign: 'center', padding: 'var(--space-12)' }}>
        <h3 className="heading-section">Advocate Profile</h3>
        <p className="body-lg" style={{ marginTop: 'var(--space-4)' }}>Manage subscription, API keys, and Bar Council credentials.</p>
      </div>
    </>
  )
}
