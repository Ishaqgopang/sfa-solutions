import type { NextAuthConfig } from 'next-auth';

// Edge-compatible auth config (no Node.js-only modules like bcryptjs).
// Used by middleware to check sessions without running credentials logic.
export const authConfig: NextAuthConfig = {
  pages: {
    signIn: '/admin/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isLoginPage = nextUrl.pathname === '/admin/login';

      if (isLoginPage) return true; // always allow the login page

      // All other /admin/* routes require authentication
      if (nextUrl.pathname.startsWith('/admin')) {
        return isLoggedIn;
      }

      return true;
    },
  },
  providers: [], // providers live only in auth.ts (Node.js runtime)
};
