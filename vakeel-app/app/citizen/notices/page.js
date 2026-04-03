'use client'

import PageHeader from '@/components/PageHeader'
import Link from 'next/link'

export default function NoticesPage() {
  const notices = [
    { id: 1, title: 'Notice to Landlord regarding Security Deposit', date: 'Oct 21, 2024', status: 'Draft', type: 'Rent Dispute' },
    { id: 2, title: 'Defective Washing Machine Return', date: 'Sep 15, 2024', status: 'Sent via Email', type: 'Consumer Complaint' }
  ]

  return (
    <>
      <PageHeader title="My Notices" />
      
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <Link href="/citizen/agent" className="btn btn--primary">Draft New Notice</Link>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Notice Title</th>
              <th>Case Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {notices.map(notice => (
              <tr key={notice.id}>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{notice.date}</td>
                <td style={{ fontWeight: 500 }}>{notice.title}</td>
                <td><span className="badge badge--type">{notice.type}</span></td>
                <td>
                  <span style={{ 
                    color: notice.status === 'Draft' ? 'var(--text-secondary)' : 'var(--success)',
                    fontSize: '13px'
                  }}>
                    {notice.status}
                  </span>
                </td>
                <td>
                  <button className="btn--link" style={{ marginRight: '16px' }}>View</button>
                  <button className="btn--link">Download PDF</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
