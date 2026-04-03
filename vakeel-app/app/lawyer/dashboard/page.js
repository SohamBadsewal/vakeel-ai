'use client'

import PageHeader from '@/components/PageHeader'
import StatCard from '@/components/StatCard'
import styles from '@/app/dashboard.module.css'

export default function LawyerDashboard() {
  const researchHistory = [
    { id: 1, date: 'TODAY', query: 'Arbitration clause limits in commercial lease', type: 'SEARCH' },
    { id: 2, date: 'YESTERDAY', query: 'Drafted Section 138 NI Act Petition', type: 'DRAFTING' },
    { id: 3, date: '20 OCT', query: 'Reviewed M/S Buildtech contracts', type: 'DOCUMENT' },
    { id: 4, date: '19 OCT', query: 'Kesavananda Bharati references summary', type: 'ANALYSIS' }
  ]

  const reminders = [
    { id: 1, text: 'Review drafting notes for Client Sharma', due: '2 Days' },
    { id: 2, text: 'Research precedent for upcoming bail hearing', due: '4 Days' }
  ]

  return (
    <>
      <PageHeader title="Workspace Overview" />

      <div className={styles.grid}>
        <div className={styles.statsRow}>
          <StatCard label="Active Cases" value="12" />
          <StatCard label="Petitions Drafted" value="48" trend="all time" />
          <StatCard label="Research Queries" value="156" />
          <StatCard label="Avg. Time Saved" value="4.2h" trend="per case" />
        </div>

        <div className={styles.twoCol}>
          <div className="card">
            <h2 className={styles.sectionTitle}>Recent AI Work</h2>
            <div className={styles.timeline}>
              {researchHistory.map((item) => (
                <div key={item.id} className={styles.timelineRow}>
                  <div className={styles.timelineDate}>{item.date}</div>
                  <div className={styles.timelineAction}>{item.query}</div>
                  <span className="badge badge--type">{item.type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className={styles.sectionTitle}>Upcoming Reminders</h2>
            <div className={styles.actionList}>
              {reminders.map((reminder) => (
                <div key={reminder.id} className={styles.actionRow} style={{ cursor: 'default' }}>
                  <span>{reminder.text}</span>
                  <span className="label-mono-sm">{reminder.due}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
