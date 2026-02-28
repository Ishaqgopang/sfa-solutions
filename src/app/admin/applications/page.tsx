import { prisma } from '@/lib/prisma';
import styles from './applications.module.css';

export const metadata = { title: 'Applications — SFA Admin' };

function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(date));
}

function StatusBadge({ status }: { status: string }) {
  return <span className={`${styles.badge} ${styles[`badge_${status}`]}`}>{status}</span>;
}

export default async function ApplicationsPage() {
  const applications = await prisma.jobApplication.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Job Applications</h1>
        <span className={styles.count}>{applications.length} total</span>
      </div>

      {applications.length === 0 ? (
        <p className={styles.empty}>No applications yet.</p>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Email</th>
                <th>Position</th>
                <th>Status</th>
                <th>CV</th>
                <th>Cover Note</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((row) => (
                <tr key={row.id}>
                  <td className={styles.nowrap}>{formatDate(row.createdAt)}</td>
                  <td>{row.name}</td>
                  <td>
                    <a href={`mailto:${row.email}`} className={styles.emailLink}>{row.email}</a>
                  </td>
                  <td>{row.position}</td>
                  <td><StatusBadge status={row.status} /></td>
                  <td>
                    <a
                      href={row.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.cvLink}
                      title={row.cvFilename}
                    >
                      Download
                    </a>
                  </td>
                  <td className={styles.noteCell}>
                    {row.coverNote
                      ? (row.coverNote.length > 80 ? row.coverNote.slice(0, 80) + '…' : row.coverNote)
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
