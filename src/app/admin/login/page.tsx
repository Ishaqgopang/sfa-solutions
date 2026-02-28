import { redirect } from 'next/navigation';
import { auth, signIn } from '../../../../auth';
import styles from './login.module.css';

export const metadata = { title: 'Admin Login — SFA Solutions' };

export default async function LoginPage() {
  const session = await auth();
  if (session) redirect('/admin/submissions');

  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <h1 className={styles.title}>Admin Login</h1>
        <form
          className={styles.form}
          action={async (formData: FormData) => {
            'use server';
            await signIn('credentials', {
              email: formData.get('email') as string,
              password: formData.get('password') as string,
              redirectTo: '/admin/submissions',
            });
          }}
        >
          <label className={styles.label} htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={styles.input}
            placeholder="admin@sfasolutions.com"
          />

          <label className={styles.label} htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className={styles.input}
            placeholder="••••••••"
          />

          <button type="submit" className={styles.submitBtn}>Sign In</button>
        </form>
      </div>
    </main>
  );
}
