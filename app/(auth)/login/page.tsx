import { LoginForm } from '@/components/auth/login-form';
import { LoadingSpinner } from '@/components/ui/loader';
import { Suspense } from 'react';

export default function LoginPage() {
  return (
    <div className='w-full max-w-[440px] rounded-lg border bg-card p-7 sm:p-9'>
      <Suspense fallback={<LoadingSpinner />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
