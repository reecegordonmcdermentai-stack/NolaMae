import { useState, useEffect } from "react";
import { Baby } from "lucide-react";
import { Card } from "@/components/ui/card";
import { type Entry } from "./EntryCard";

interface TodaySummaryProps {
  bottleCount: number;
  nappyCount: number;
  entries: Entry[];
}

function formatTimeSince(timestamp: number | null): string {
  if (!timestamp) return "--";
  
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (minutes < 1) {
    return "Just now";
  }
  if (hours === 0) {
    return `${minutes}m ago`;
  }
  if (remainingMinutes === 0) {
    return `${hours}h ago`;
  }
  return `${hours}h ${remainingMinutes}m ago`;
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

export default function TodaySummary({ bottleCount, nappyCount, entries = [] }: TodaySummaryProps) {
  const [, setTick] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const todaysEntries = entries.filter(e => isToday(e.timestamp));
  const lastBottle = todaysEntries.find(e => e.type === "bottle")?.timestamp ?? null;
  const lastNappy = todaysEntries.find(e => e.type === "nappy")?.timestamp ?? null;

  return (
    <Card className="p-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
      <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3 text-center">
        Today's Summary
      </h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mb-2">
            <Baby className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <span data-testid="text-bottle-count" className="text-3xl font-bold text-gray-800 dark:text-gray-100">
            {bottleCount}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">Bottles</span>
          <span 
            data-testid="text-last-bottle"
            className="text-xs text-gray-400 dark:text-gray-500 mt-1"
          >
            Last: {formatTimeSince(lastBottle)}
          </span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center mb-2">
            <span className="text-2xl">💩</span>
          </div>
          <span data-testid="text-nappy-count" className="text-3xl font-bold text-gray-800 dark:text-gray-100">
            {nappyCount}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">Nappies</span>
          <span 
            data-testid="text-last-nappy"
            className="text-xs text-gray-400 dark:text-gray-500 mt-1"
          >
            Last: {formatTimeSince(lastNappy)}
          </span>
        </div>
      </div>
    </Card>
  );
}
