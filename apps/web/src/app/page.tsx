import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import { CommuteScene } from '@/components/landing/commute-scene';
import { CostSplit } from '@/components/landing/cost-split';
import styles from '@/components/landing/landing.module.css';
import { AppLogo } from '@/components/layout/app-logo';
import { PwaLandingOverlay } from '@/components/pwa/pwa-landing-overlay';
import { getCurrentUser } from '@/lib/auth/session';

// One label per intent: every route to the login uses this exact string.
const LOGIN_CTA = 'Continue to login';

// The same fictional departures the sample ride page uses.
const samples = [
  { time: '8:10', to: 'Noida Sector 62', seats: '2 seats left' },
  { time: '9:05', to: 'Botanical Garden Metro', seats: '2 seats left' },
  { time: '10:00', to: 'Noida Sector 18', seats: 'Full' },
];

const steps = [
  {
    title: 'Sign in',
    detail: 'Use your email and a one-time code, or your Google account.',
  },
  {
    title: 'Get approved',
    detail: 'Add your tower, flat and vehicle. A society admin checks that you live here.',
  },
  {
    title: 'Ride together',
    detail: 'Post the seats you have, or ask for one. The car owner confirms each request.',
  },
];

const rules = [
  {
    title: 'Only PG2 residents',
    detail: 'Nobody can see or book rides until an admin approves their account.',
  },
  {
    title: 'Costs shared, no profit',
    detail: 'Private cars only. You split fuel and tolls, and agree the amount before you set off.',
  },
  {
    title: 'No car? Post a request',
    detail: 'Say where and when you travel, and car owners on that route can find you.',
  },
];

export default async function LandingPage() {
  // The installed PWA launches at `/`. Without this, an already-signed-in
  // resident lands on the marketing page every time they open the app.
  const user = await getCurrentUser();
  if (user) {
    redirect('/dashboard');
  }

  return (
    <>
      <PwaLandingOverlay />
      <main id="main-content" className={styles.page}>
        <section className={styles.hero}>
          <div className={`${styles.wrap} ${styles.top}`}>
            <AppLogo compact href="/" />
            <Link href="/login" className={styles.login}>
              Login
            </Link>
          </div>

          <div className={`${styles.wrap} ${styles.gantry}`}>
            <span className={styles.beam} aria-hidden />
            <span className={styles.post} style={{ left: 0 }} aria-hidden />
            <span className={styles.post} style={{ right: 0 }} aria-hidden />
            <div className={styles.boards}>
              <div className={styles.board}>
                <h1>Share the drive to work.</h1>
                <p>
                  Panchsheel Greens 2 residents post their daily commute, fill the empty seats and
                  split the fuel.
                </p>
                <div className={styles.actions}>
                  <Link href="/login" className={styles.go}>
                    {LOGIN_CTA}
                  </Link>
                  <Link href="/demo" className={styles.try}>
                    Try sample rides
                  </Link>
                </div>
              </div>
              <div className={`${styles.board} ${styles.times}`}>
                <h2>Sample morning from PG2</h2>
                <ul>
                  {samples.map((ride) => (
                    <li key={ride.time}>
                      <time>{ride.time}</time>
                      <b>{ride.to}</b>
                      <span>{ride.seats}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <CommuteScene />
        </section>

        <section className={styles.section}>
          <div className={`${styles.wrap} ${styles.split}`}>
            <div>
              <h2>Four people, one tank of fuel.</h2>
              <p className={styles.lead}>
                Drive alone and you pay for all of it. Set what your day costs, then fill the seats.
              </p>
            </div>
            <CostSplit />
          </div>
        </section>

        <section id="how-it-works" className={`${styles.section} ${styles.route}`}>
          <div className={styles.wrap}>
            <h2>From your flat to a shared ride</h2>
            <ol className={styles.stops}>
              {steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`${styles.wrap} ${styles.home}`}>
            <div className={styles.photo}>
              <Image
                src="/branding/pwa-carousel/pg2-aerial.jpg"
                alt="Aerial view of the Panchsheel Greens 2 towers in Greater Noida"
                fill
                sizes="(min-width: 860px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2>You ride with your neighbours</h2>
              <ul className={styles.rules}>
                {rules.map((rule) => (
                  <li key={rule.title}>
                    <b>{rule.title}</b>
                    <span>{rule.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className={styles.end}>
          <div className={styles.wrap}>
            <div className={styles.endIn}>
              <h2>Someone may be going your way tomorrow.</h2>
              <Link href="/login" className={styles.go}>
                {LOGIN_CTA}
              </Link>
            </div>
            <footer className={styles.foot}>
              <span>Car Pool PG2, Panchsheel Greens 2, Greater Noida</span>
              <Link href="/terms">Terms and safety rules</Link>
            </footer>
          </div>
        </div>
      </main>
    </>
  );
}
