import { CarFront } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { TripFeed } from '@/components/trips/trip-feed';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Sample rides',
  description: 'Try Car Pool PG2’s ride search and booking flow with fictional trips.',
  alternates: { canonical: null },
  openGraph: null,
  robots: { index: false, follow: true },
};

export default function DemoPage() {
  return (
    <main
      id="main-content"
      className="mx-auto min-h-svh w-full max-w-6xl space-y-5 px-4 py-5 sm:px-7 sm:py-8"
    >
      <header className="flex flex-wrap items-center justify-between gap-2 border-b pb-4">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
          <CarFront className="size-5 text-primary" aria-hidden /> Car Pool PG2
        </Link>
        <Button asChild variant="outline">
          <Link href="/login">Resident login</Link>
        </Button>
      </header>
      <section aria-labelledby="sample-heading" className="road-sign px-6 py-8 sm:px-9">
        <p className="text-sm font-medium text-white/85">Sample rides</p>
        <h1 id="sample-heading" className="mt-1 text-4xl font-bold sm:text-5xl">
          Plan a shared commute.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/90 sm:text-base">
          Try the resident ride feed with fictional trips. Sample seat requests stay in this page.
        </p>
      </section>
      <TripFeed currentUserId="demo-visitor" currentUserRole="USER" demo />
    </main>
  );
}
