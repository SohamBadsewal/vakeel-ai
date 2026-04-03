import PageHeader from '@/components/PageHeader'

export default function CitizenProfilePage() {
  return (
    <>
      <PageHeader title="My Profile" breadcrumb="Profile" />
      <div className="card" style={{ marginTop: 'var(--space-6)', textAlign: 'center', padding: 'var(--space-12)' }}>
        <h3 className="heading-section">Profile View</h3>
      </div>
    </>
  )
}
