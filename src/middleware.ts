import NextAuth from 'next-auth';
import { authConfig } from '../auth.config';

// Use the edge-compatible config (no bcryptjs) for the middleware
export const { auth: middleware } = NextAuth(authConfig);

export const config = {
  matcher: ['/admin/:path*'],
};
