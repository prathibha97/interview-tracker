'use client';

import { Button } from '@/components/ui/button';

export default function DashboardError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <div className='desk-empty my-8' role='alert'><h1>We couldn’t load this workspace.</h1><p className='mt-4 mb-6'>Your records haven’t been changed. Please try again. If this continues, check the database connection and server logs.</p><Button onClick={reset}>Try again</Button></div>;
}
