import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { type Entry } from "@shared/schema";

interface TodaySummaryProps {
  entries: Entry[];
}

function isToday(timestamp: number): boolean {
  const today = new Date();
  const entryDate = new Date(timestamp);
  return (
    today.getDate() === entryDate.getDate() &&
    today.getMonth() === entryDate.getMonth() &&
    today.getFullYear() === entryDate.getFullYear()
  );
}

function formatTimeSince(timestamp: number | null): string {
  if (!timestamp) return "—";
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (minutes < 1) return "Just now";
  if (hours === 0) return `${minutes}m ago`;
  if (remainingMinutes === 0) return `${hours}h ago`;
  return `${hours}h ${remainingMinutes}m ago`;
}

export default function TodaySummary({ entries }: TodaySummaryProps) {
  const [, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 60000);
    return () => clearInterval(interval);
  }, []);

  const todaysEntries = entries.filter(e => isToday(e.timestamp));
  const bottleCount = todaysEntries.filter(e => e.type === "bottle").length;
  const nappyCount = todaysEntries.filter(e => e.type === "nappy").length;
  const lastBottle = todaysEntries.find(e => e.type === "bottle")?.timestamp ?? null;
  const lastNappy = todaysEntries.find(e => e.type === "nappy")?.timestamp ?? null;

  return (
    <Card className="p-4 border border-card-border bg-card shadow-xs">
      <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4 text-center">
        Today
      </h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col items-center gap-1">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-800/50 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-blue-600 dark:text-blue-400" stroke="currentColor" strokeWidth={1.8}>
              <path d="M8 3h8M9 3v2a2 2 0 0 0-.5 1.3L8 10v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-9l-.5-3.7A2 2 0 0 0 15 5V3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 14h8" strokeLinecap="round" />
            </svg>
          </div>
          <span data-testid="text-bottle-count" className="text-2xl font-bold text-foreground tabular-nums">{bottleCount}</span>
          <span className="text-xs text-muted-foreground">Bottles</span>
          <span data-testid="text-last-bottle" className="text-xs text-muted-foreground/70">
            {lastBottle ? formatTimeSince(lastBottle) : "None yet"}
          </span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/40 border border-amber-200 dark:border-amber-800/50 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-amber-600 dark:text-amber-400" stroke="currentColor" strokeWidth={1.8}>
              <path d="M3 9c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeLinecap="round" />
            </svg>
          </div>
          <span data-testid="text-nappy-count" className="text-2xl font-bold text-foreground tabular-nums">{nappyCount}</span>
          <span className="text-xs text-muted-foreground">Nappies</span>
          <span data-testid="text-last-nappy" className="text-xs text-muted-foreground/70">
            {lastNappy ? formatTimeSince(lastNappy) : "None yet"}
          </span>
        </div>
      </div>
    </Card>
  );
}
