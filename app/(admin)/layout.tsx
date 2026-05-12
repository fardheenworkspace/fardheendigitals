import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  // login page is handled separately — let it render without redirect
  return <>{children}</>;
}
