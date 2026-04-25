import { useState, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { queryClient, apiRequest } from "@/lib/queryClient";
import ActionButton from "@/components/ActionButton";
import TodaySummary from "@/components/TodaySummary";
import DateGroup from "@/components/DateGroup";
import BottleTimer from "@/components/BottleTimer";
import { type Entry } from "@shared/schema";
import { RefreshCw, LogOut, Info, PenLine, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const iconPath = "/icon-192.png";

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
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [customText, setCustomText] = useState("");
  const [showCustom, setShowCustom] = useState(false);
  const customInputRef = useRef<HTMLInputElement>(null);

  const encodedCode = encodeURIComponent(familyCode);

  const { data: entries = [], isLoading, refetch } = useQuery<Entry[]>({
    queryKey: ["/api/families", familyCode, "entries"],
    queryFn: async () => {
      const res = await fetch(`/api/families/${encodedCode}/entries`);
      if (!res.ok) throw new Error("Failed to fetch entries");
      return res.json();
    },
    refetchInterval: 30000,
  });

  const addMutation = useMutation({
    mutationFn: async (type: string) => {
      const res = await apiRequest("POST", `/api/families/${encodedCode}/entries`, {
        type,
        loggedBy: name,
        timestamp: Date.now(),
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/families", familyCode, "entries"] });
    },
    onError: (err: any) => {
      toast({
        variant: "destructive",
        title: "Couldn't log entry",
        description: err?.message ?? "Please check your connection and try again.",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/entries/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/families", familyCode, "entries"] });
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Couldn't delete entry",
        description: "Please check your connection and try again.",
      });
    },
  });

  const handleCustomSubmit = () => {
    const text = customText.trim();
    if (!text) return;
    addMutation.mutate(text, {
      onSuccess: () => {
        setCustomText("");
        setShowCustom(false);
      },
    });
  };

  const handleCustomKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleCustomSubmit();
    if (e.key === "Escape") {
      setShowCustom(false);
      setCustomText("");
    }
  };

  const handleToggleCustom = () => {
    setShowCustom(v => {
      if (!v) {
        setTimeout(() => customInputRef.current?.focus(), 50);
      }
      return !v;
    });
    if (showCustom) setCustomText("");
  };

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
      <div className="max-w-[480px] mx-auto px-4 py-5 space-y-4">

        <header className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl overflow-hidden shadow border border-border/50 flex-shrink-0">
            <img src={iconPath} alt="Baby Track" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 data-testid="text-app-title" className="text-lg font-bold text-foreground tracking-tight leading-tight">
              Baby Track
            </h1>
            <p className="text-xs text-muted-foreground">
              Family <span data-testid="text-family-code" className="font-mono font-semibold text-primary">{familyCode}</span>
              {" · "}
              <span data-testid="text-user-name">{name}</span>
            </p>
          </div>
          <div className="flex items-center gap-0.5">
            <button
              data-testid="button-about"
              onClick={() => setLocation("/about")}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
              title="About"
            >
              <Info className="w-4 h-4" />
            </button>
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

          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <button
              data-testid="button-toggle-custom"
              onClick={handleToggleCustom}
              className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-muted/30 transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-900/40 border border-violet-200 dark:border-violet-800/50 flex items-center justify-center flex-shrink-0">
                <PenLine className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              </div>
              <div className="flex-1">
                <span className="text-sm font-semibold text-foreground">Custom note</span>
                <p className="text-xs text-muted-foreground">Log anything else — medicine, bath, weigh-in…</p>
              </div>
              <Plus className={`w-4 h-4 text-muted-foreground transition-transform ${showCustom ? "rotate-45" : ""}`} />
            </button>

            {showCustom && (
              <div className="px-4 pb-4 space-y-2 border-t border-border">
                <div className="pt-3 flex gap-2">
                  <input
                    ref={customInputRef}
                    data-testid="input-custom-note"
                    type="text"
                    value={customText}
                    onChange={e => setCustomText(e.target.value)}
                    onKeyDown={handleCustomKeyDown}
                    placeholder="e.g. Medicine, bath time, weighed 4.2kg…"
                    maxLength={100}
                    className="flex-1 rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                  />
                  <button
                    data-testid="button-log-custom"
                    onClick={handleCustomSubmit}
                    disabled={!customText.trim() || addMutation.isPending}
                    className="px-4 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold disabled:opacity-40 transition-all active:scale-95 flex-shrink-0"
                  >
                    Log
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">
                  {customText.length}/100 characters
                </p>
              </div>
            )}
          </div>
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

        <div className="h-4" />
      </div>
    </div>
  );
}
