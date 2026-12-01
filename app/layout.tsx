import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Stagebook — A clearer next step', template: '%s · Stagebook' },
  description: 'Stagebook connects candidates, interviews, and hiring feedback in one thoughtful workspace. A clearer next step for every interview.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang='en'><body className='antialiased'>{children}</body></html>;
}
