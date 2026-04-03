'use client'

import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import StatCard from '@/components/StatCard'
import styles from '@/app/dashboard.module.css'

export default function CitizenDashboard() {
  const recentActivity = [
    { id: 1, date: '21 OCT', action: 'Drafted Rent Dispute Notice', type: 'NOTICE' },
    { id: 2, date: '18 OCT', action: 'Uploaded Lease Agreement 2024', type: 'DOCUMENT' },
    { id: 3, date: '15 OCT', action: 'Explainer: Consumer Rights Act', type: 'LEARNING' },
    { id: 4, date: '10 OCT', action: 'Searched for "Tenant eviction bounds"', type: 'SEARCH' }
  ]

  const quickActions = [
    { label: 'Draft a Legal Notice', href: '/citizen/agent' },
    { label: 'Explain a Document', href: '/citizen/understand' },
    { label: 'Know Your Rights', href: '/citizen/rights' },
    { label: 'Search Case Law', href: '/citizen/search' }
  ]

  return (
    <>
      <PageHeader title="Good morning" />

      <div className={styles.grid}>
        <div className={styles.statsRow}>
          <StatCard label="Notices Drafted" value="2" trend="since joining" />
          <StatCard label="Documents Explained" value="5" />
          <StatCard label="Active Matters" value="1" />
          <StatCard label="Last Activity" value="2d" />
        </div>

        <div className={styles.twoCol}>
          <div className="card">
            <h2 className={styles.sectionTitle}>Recent Activity</h2>
            <div className={styles.timeline}>
              {recentActivity.map((activity) => (
                <div key={activity.id} className={styles.timelineRow}>
                  <div className={styles.timelineDate}>{activity.date}</div>
                  <div className={styles.timelineAction}>{activity.action}</div>
                  <span className="badge badge--type">{activity.type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className={styles.sectionTitle}>Quick Actions</h2>
            <div className={styles.actionList}>
              {quickActions.map((action, i) => (
                <Link key={i} href={action.href} className={styles.actionRow}>
                  <span>{action.label}</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
