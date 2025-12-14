import { useState, useEffect } from "react";
import ActionButton from "@/components/ActionButton";
import TodaySummary from "@/components/TodaySummary";
import DateGroup from "@/components/DateGroup";
import DeleteConfirmDialog from "@/components/DeleteConfirmDialog";
import { type Entry } from "@/components/EntryCard";

const STORAGE_KEY = "nolas-tracker-entries";

function formatDateKey(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });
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

export default function Home() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setEntries(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse stored entries:", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const addEntry = (type: "bottle" | "nappy") => {
    const newEntry: Entry = {
      id: crypto.randomUUID(),
      type,
      timestamp: Date.now(),
    };
    setEntries((prev) => [newEntry, ...prev]);
  };

  const deleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
    setDeleteId(null);
  };

  const todaysEntries = entries.filter((e) => isToday(e.timestamp));
  const bottleCount = todaysEntries.filter((e) => e.type === "bottle").length;
  const nappyCount = todaysEntries.filter((e) => e.type === "nappy").length;

  const groupedEntries = entries.reduce<Record<string, Entry[]>>((acc, entry) => {
    const dateKey = formatDateKey(entry.timestamp);
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(entry);
    return acc;
  }, {});

  const sortedDates = Object.keys(groupedEntries).sort((a, b) => {
    const dateA = groupedEntries[a][0].timestamp;
    const dateB = groupedEntries[b][0].timestamp;
    return dateB - dateA;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-100 to-pink-100 dark:from-pink-950 dark:via-purple-950 dark:to-pink-900">
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        <header className="text-center">
          <h1 
            data-testid="text-app-title"
            className="text-2xl font-bold text-purple-800 dark:text-purple-200"
          >
            Nola's Tracker
          </h1>
          <p className="text-sm text-purple-600 dark:text-purple-300 mt-1">
            Tap to log feeding or nappy change
          </p>
        </header>

        <div className="space-y-3">
          <ActionButton type="bottle" onClick={() => addEntry("bottle")} />
          <ActionButton type="nappy" onClick={() => addEntry("nappy")} />
        </div>

        <TodaySummary bottleCount={bottleCount} nappyCount={nappyCount} />

        {sortedDates.length > 0 ? (
          <div className="space-y-4">
            {sortedDates.map((date) => (
              <DateGroup
                key={date}
                date={date}
                entries={groupedEntries[date]}
                onDeleteClick={(id) => setDeleteId(id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-purple-600 dark:text-purple-300">
            <p>No entries yet</p>
            <p className="text-sm mt-1">Tap a button above to start tracking</p>
          </div>
        )}

        <DeleteConfirmDialog
          open={deleteId !== null}
          onConfirm={() => deleteId && deleteEntry(deleteId)}
          onCancel={() => setDeleteId(null)}
        />
      </div>
    </div>
  );
}
