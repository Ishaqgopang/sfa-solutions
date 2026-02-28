import { redirect } from 'next/navigation';
import { auth, signOut } from '../../../auth';
import Link from 'next/link';
import styles from './layout.module.css';

export const metadata = { title: 'Admin — SFA Solutions' };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  // Protect all /admin/* routes except /admin/login
  if (!session) {
    redirect('/admin/login');
  }

  return (
    <div className={styles.shell}>
      <nav className={styles.nav}>
        <span className={styles.brand}>SFA Admin</span>
        <div className={styles.navLinks}>
          <Link href="/admin/submissions" className={styles.navLink}>Submissions</Link>
          <Link href="/admin/applications" className={styles.navLink}>Applications</Link>
          <form
            action={async () => {
              'use server';
              await signOut({ redirectTo: '/admin/login' });
            }}
          >
            <button type="submit" className={styles.signOutBtn}>Sign Out</button>
          </form>
        </div>
      </nav>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
