import { prisma } from '@/lib/prisma';
import styles from './submissions.module.css';

export const metadata = { title: 'Submissions — SFA Admin' };

function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(date));
}

function StatusBadge({ status }: { status: string }) {
  return <span className={`${styles.badge} ${styles[`badge_${status}`]}`}>{status}</span>;
}

export default async function SubmissionsPage() {
  const submissions = await prisma.contactSubmission.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Contact Submissions</h1>
        <span className={styles.count}>{submissions.length} total</span>
      </div>

      {submissions.length === 0 ? (
        <p className={styles.empty}>No submissions yet.</p>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Email</th>
                <th>Practice</th>
                <th>Specialty</th>
                <th>Status</th>
                <th>Message</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((row) => (
                <tr key={row.id}>
                  <td className={styles.nowrap}>{formatDate(row.createdAt)}</td>
                  <td>{row.name}</td>
                  <td>
                    <a href={`mailto:${row.email}`} className={styles.emailLink}>{row.email}</a>
                  </td>
                  <td>{row.practiceName ?? '—'}</td>
                  <td>{row.specialty ?? '—'}</td>
                  <td><StatusBadge status={row.status} /></td>
                  <td className={styles.msgCell} title={row.message}>
                    {row.message.length > 80 ? row.message.slice(0, 80) + '…' : row.message}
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
