'use client';

import { useEffect, useState } from 'react';

interface Props {
  targetDate: string;
  theme?: 'dark' | 'light' | 'golden';
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculate(target: string): TimeLeft {
  const diff = new Date(target).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownTimer({ targetDate, theme = 'dark' }: Props) {
  const [time, setTime] = useState<TimeLeft>(calculate(targetDate));
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      const t = calculate(targetDate);
      setTime(t);
      if (t.days === 0 && t.hours === 0 && t.minutes === 0 && t.seconds === 0) {
        setArrived(true);
        clearInterval(id);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const styles = {
    dark: {
      wrap: 'bg-[#0D2419]/80 border border-[#C9A84C]/30',
      label: 'text-[#C9A84C]',
      num: 'text-white',
      divider: 'text-[#C9A84C]',
      arrived: 'text-[#C9A84C]',
    },
    light: {
      wrap: 'bg-white/80 border border-[#D4A5A5]',
      label: 'text-[#8B3A52]',
      num: 'text-[#3D2B1F]',
      divider: 'text-[#D4A5A5]',
      arrived: 'text-[#8B3A52]',
    },
    golden: {
      wrap: 'bg-[#2C1810]/90 border border-[#C9A84C]/40',
      label: 'text-[#C9A84C]',
      num: 'text-white',
      divider: 'text-[#C9A84C]',
      arrived: 'text-[#C9A84C]',
    },
  }[theme];

  if (arrived) {
    return (
      <div className={`rounded-2xl px-8 py-6 text-center ${styles.wrap}`}>
        <p className={`text-xl font-serif italic tracking-wide ${styles.arrived}`}>
          ✨ The sacred moment has arrived ✨
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.minutes },
    { label: 'Seconds', value: time.seconds },
  ];

  return (
    <div className={`rounded-2xl px-6 py-6 ${styles.wrap}`}>
      <p className={`text-center text-xs uppercase tracking-widest mb-5 ${styles.label}`}>
        Counting down to the celebration
      </p>
      <div className="flex items-center justify-center gap-4">
        {units.map((u, i) => (
          <div key={u.label} className="flex items-center gap-4">
            <div className="text-center min-w-[60px]">
              <p className={`text-5xl font-bold tabular-nums leading-none ${styles.num}`}>
                {String(u.value).padStart(2, '0')}
              </p>
              <p className={`text-xs uppercase tracking-widest mt-2 ${styles.label}`}>{u.label}</p>
            </div>
            {i < 3 && <span className={`text-3xl font-light pb-4 ${styles.divider}`}>:</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
