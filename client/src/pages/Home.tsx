import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import ActionButton from "@/components/ActionButton";
import TodaySummary from "@/components/TodaySummary";
import DateGroup from "@/components/DateGroup";
import BottleTimer from "@/components/BottleTimer";
import { type Entry } from "@shared/schema";
import { RefreshCw, LogOut, ChevronDown } from "lucide-react";

interface HomeProps {
  name: string;
  familyCode: string;
  onLogout: () => void;
}

function formatDateLabel(timestamp: number): string {
  const date = new Date(timestamp);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const isToday =
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear();

  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  if (isToday) return "Today";
  if (isYesterday) return "Yesterday";

  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function getDateKey(timestamp: number): string {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export default function Home({ name, familyCode, onLogout }: HomeProps) {
  const [showAbout, setShowAbout] = useState(false);

  const { data: entries = [], isLoading, refetch } = useQuery<Entry[]>({
    queryKey: ["/api/families", familyCode, "entries"],
    queryFn: async () => {
      const res = await fetch(`/api/families/${familyCode}/entries`);
      if (!res.ok) throw new Error("Failed to fetch entries");
      return res.json();
    },
    refetchInterval: 30000,
  });

  const addMutation = useMutation({
    mutationFn: async (type: "bottle" | "nappy") => {
      const res = await apiRequest("POST", `/api/families/${familyCode}/entries`, {
        type,
        loggedBy: name,
        timestamp: Date.now(),
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/families", familyCode, "entries"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/entries/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/families", familyCode, "entries"] });
    },
  });

  const groupedEntries = entries.reduce<Record<string, { label: string; entries: Entry[] }>>((acc, entry) => {
    const dateKey = getDateKey(entry.timestamp);
    if (!acc[dateKey]) {
      acc[dateKey] = { label: formatDateLabel(entry.timestamp), entries: [] };
    }
    acc[dateKey].entries.push(entry);
    return acc;
  }, {});

  const sortedDateKeys = Object.keys(groupedEntries).sort((a, b) => {
    const dateA = groupedEntries[a].entries[0].timestamp;
    const dateB = groupedEntries[b].entries[0].timestamp;
    return dateB - dateA;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-[480px] mx-auto px-4 py-6 space-y-5">

        <header className="flex items-center justify-between">
          <div>
            <h1 data-testid="text-app-title" className="text-xl font-semibold text-foreground tracking-tight">
              That Time Again
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Family <span data-testid="text-family-code" className="font-mono font-semibold text-primary">{familyCode}</span>
              {" · "}
              <span data-testid="text-user-name">{name}</span>
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              data-testid="button-refresh"
              onClick={() => refetch()}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
            </button>
            <button
              data-testid="button-logout"
              onClick={onLogout}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
              title="Leave family"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        <BottleTimer entries={entries} />

        <div className="space-y-2.5">
          <ActionButton
            type="bottle"
            onClick={() => addMutation.mutate("bottle")}
            disabled={addMutation.isPending}
          />
          <ActionButton
            type="nappy"
            onClick={() => addMutation.mutate("nappy")}
            disabled={addMutation.isPending}
          />
        </div>

        <TodaySummary entries={entries} />

        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground text-sm">
            Loading entries...
          </div>
        ) : sortedDateKeys.length > 0 ? (
          <div className="space-y-3">
            {sortedDateKeys.map((dateKey) => (
              <DateGroup
                key={dateKey}
                date={groupedEntries[dateKey].label}
                entries={groupedEntries[dateKey].entries}
                onDelete={(id) => deleteMutation.mutate(id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-muted-foreground">
            <p className="text-sm">No entries yet</p>
            <p className="text-xs mt-1 opacity-70">Tap a button above to log the first one</p>
          </div>
        )}

        <div className="border border-border rounded-2xl overflow-hidden">
          <button
            data-testid="button-about"
            onClick={() => setShowAbout(v => !v)}
            className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-muted/30 transition-colors"
          >
            <div>
              <p className="text-sm font-medium text-foreground">Why this exists</p>
              <p className="text-xs text-muted-foreground mt-0.5">A note from the developer</p>
            </div>
            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${showAbout ? "rotate-180" : ""}`} />
          </button>

          {showAbout && (
            <div data-testid="section-about" className="px-5 pb-5 space-y-3 border-t border-border">
              <div className="pt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  My daughter Nola was born in early 2025, and like most new parents, we were immediately overwhelmed — not just by the joy and exhaustion, but by the sheer number of small things to remember. When did she last eat? Who gave the last nappy change? Was it two hours or three?
                </p>
                <p>
                  I built this app on maternity leave as a practical solution to a real problem. Existing baby apps felt cluttered or required account sign-ups just to log a feed. This is something simpler — type a name, share a code, and start logging. Everyone helping out sees the same log instantly.
                </p>
                <p>
                  It's also a piece of portfolio work — a small, polished, full-stack React app built with TypeScript, Express, PostgreSQL, and Drizzle ORM. Mobile-first design, shared state via the server, and browser notifications for the 3-hour reminder.
                </p>
                <p className="text-foreground font-medium">
                  Named for Nola. Built out of necessity, with love.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="h-4" />
      </div>
    </div>
  );
}
