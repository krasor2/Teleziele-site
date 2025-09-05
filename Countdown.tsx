import { useEffect, useMemo, useState } from "react";

type Props = { targetISO: string };

function plural(pl1: string, pl2: string, pl5: string, n: number) {
  const mod10 = n % 10, mod100 = n % 100;
  if (n === 1) return pl1;
  if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return pl2;
  return pl5;
}

export default function Countdown({ targetISO }: Props) {
  if (!targetISO) return null;
  const target = useMemo(() => new Date(targetISO).getTime(), [targetISO]);
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, target - now);
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  if (totalSec === 0) {
    return <div aria-live="polite" className="tz-countdown">Dostawa właśnie teraz 🚚</div>;
  }

  return (
    <div aria-live="polite" className="tz-countdown">
      <span>{days} {plural("dzień", "dni", "dni", days)}</span>{" • "}
      <span>{hours} {plural("godzina", "godziny", "godzin", hours)}</span>{" • "}
      <span>{minutes} {plural("minuta", "minuty", "minut", minutes)}</span>{" • "}
      <span>{seconds} {plural("sekunda", "sekundy", "sekund", seconds)}</span>
    </div>
  );
}