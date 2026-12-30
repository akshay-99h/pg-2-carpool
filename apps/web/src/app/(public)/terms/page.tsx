import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MarkdownContent } from '@/components/ui/markdown-content';
import { db } from '@/lib/db';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Read the Car Pool PG2 resident rideshare terms and participation rules.',
  alternates: { canonical: '/terms' },
  openGraph: { url: '/terms' },
};

export const dynamic = 'force-dynamic';

export default async function PublicTermsPage() {
  const terms = await db.termsDocument.findFirst({
    where: { active: true },
    orderBy: { publishedAt: 'desc' },
  });

  return (
    <main className="min-h-screen bg-muted/30 p-4 md:p-8">
      <div className="mx-auto max-w-3xl">
        <Card className="auth-hero-card">
          <CardHeader>
            <CardTitle>{terms?.title ?? 'Terms & Conditions'}</CardTitle>
          </CardHeader>
          <CardContent>
            <MarkdownContent content={terms?.content ?? 'Terms not available yet.'} />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
