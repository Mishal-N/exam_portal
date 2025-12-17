import { AdminLoginForm } from '@/app/components/auth/admin-login-form';
import { Logo } from '@/app/components/layout/logo';

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-br from-background to-blue-200 dark:to-blue-950">
        <div className="flex flex-col items-center justify-center w-full max-w-sm">
            <Logo className="mb-8" />
            <AdminLoginForm />
        </div>
    </main>
  );
}
