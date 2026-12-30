'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { AppLogo } from '@/components/layout/app-logo';
import { MobileShell } from '@/components/layout/mobile-shell';

import { LoginForm } from '../forms/login-form';
import { useIsPwaMobile } from './use-pwa-mobile';

export function PwaAdaptiveLogin() {
  const isPwaMobile = useIsPwaMobile();

  if (isPwaMobile) {
    return (
      <main className="min-h-[100dvh] overflow-hidden bg-background pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)]">
        <section className="p-3 pb-0">
          <div className="road-sign p-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              Back
            </Link>
            <h1 className="mt-3 font-heading text-3xl font-semibold leading-tight">
              Continue to your resident account
            </h1>
            <p className="mt-2 text-sm text-white/90">
              Sign in with your email OTP or Google account to reach your trips and bookings.
            </p>
          </div>
        </section>

        <section className="mt-3 px-4 pt-3">
          <div className="flex items-center justify-between gap-3">
            <AppLogo compact href="/" />
            <span className="status-chip rounded-full px-2.5 py-1 text-xs font-semibold text-primary">
              Secure login
            </span>
          </div>
          <LoginForm mode="pwa" className="mt-3 pb-4" />
        </section>
      </main>
    );
  }

  return (
    <MobileShell withBottomInset={false} className="pt-5">
      <section className="mx-auto w-full max-w-5xl space-y-4">
        <div className="surface-raised flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
          <AppLogo compact href="/" />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to home
          </Link>
        </div>
        <LoginForm />
      </section>
    </MobileShell>
  );
}
