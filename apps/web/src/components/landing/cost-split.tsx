'use client';

import { UserRound } from 'lucide-react';
import { useState } from 'react';

import styles from './landing.module.css';

const rupees = (value: number) => `₹${Math.round(value).toLocaleString('en-IN')}`;

export function CostSplit() {
  const [cost, setCost] = useState(400);
  const [people, setPeople] = useState(4);
  const each = cost / people;

  return (
    <div className={styles.meter}>
      <div className={styles.amount}>
        <label htmlFor="day-cost">Fuel and tolls for one day</label>
        <output htmlFor="day-cost">{rupees(cost)}</output>
      </div>
      <input
        id="day-cost"
        type="range"
        min={100}
        max={1200}
        step={20}
        value={cost}
        onChange={(event) => setCost(Number(event.target.value))}
      />

      <fieldset className="mt-4">
        <legend>People in the car</legend>
        <div className={styles.seats}>
          {[1, 2, 3, 4].map((seat) => (
            <button
              key={seat}
              type="button"
              data-on={seat <= people}
              aria-pressed={seat === people}
              aria-label={seat === 1 ? 'Just the driver' : `${seat} people`}
              onClick={() => setPeople(seat)}
            >
              <UserRound className="size-8" strokeWidth={2.4} aria-hidden />
            </button>
          ))}
        </div>
      </fieldset>

      <div className={styles.each} aria-live="polite">
        <strong>{rupees(each)}</strong>
        <p>
          {people === 1
            ? 'a day, all of it yours. Fill a seat to see it drop.'
            : `each a day. Over 22 working days, that is ${rupees((cost - each) * 22)} less per person than driving alone.`}
        </p>
        <small>
          An example with an even split. Residents agree the real share before the ride.
        </small>
      </div>
    </div>
  );
}
