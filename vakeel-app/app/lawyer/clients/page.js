'use client'

import PageHeader from '@/components/PageHeader'

export default function ClientsPage() {
  const clients = [
    { id: 1, name: 'Suresh Menon', email: 'suresh@example.com', phone: '+91 9876543210', case: 'Property Dispute v. Builders', status: 'Active' },
    { id: 2, name: 'Priya Sharma', email: 'priya.s@example.com', phone: '+91 9988776655', case: 'Employment Termination', status: 'Pending Review' }
  ]

  return (
    <>
      <PageHeader title="Client Management" />
      
      <div style={{ marginBottom: 'var(--space-6)', display: 'flex', gap: 'var(--space-4)' }}>
        <button className="btn btn--primary">Add New Client</button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Client Name</th>
              <th>Contact Info</th>
              <th>Active Case Summary</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map(c => (
              <tr key={c.id}>
                <td style={{ fontWeight: 500 }}>{c.name}</td>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column', fontSize: '12px', color: 'var(--text-secondary)' }}>
                    <span>{c.email}</span>
                    <span>{c.phone}</span>
                  </div>
                </td>
                <td>{c.case}</td>
                <td>
                  <span style={{ 
                    color: c.status === 'Active' ? 'var(--success)' : 'var(--accent-gold)',
                    fontSize: '13px'
                  }}>
                    {c.status}
                  </span>
                </td>
                <td>
                  <button className="btn--link" style={{ marginRight: '16px' }}>Files</button>
                  <button className="btn--link">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
