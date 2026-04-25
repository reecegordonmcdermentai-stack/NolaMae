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
  const d = new Date(timestamp);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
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
    if (e.key === "Escape") { setShowCustom(false); setCustomText(""); }
  };

  const handleToggleCustom = () => {
    setShowCustom(v => {
      if (!v) setTimeout(() => customInputRef.current?.focus(), 60);
      return !v;
    });
    if (showCustom) setCustomText("");
  };

  const groupedEntries = entries.reduce<Record<string, { label: string; entries: Entry[] }>>((acc, entry) => {
    const key = getDateKey(entry.timestamp);
    if (!acc[key]) acc[key] = { label: formatDateLabel(entry.timestamp), entries: [] };
    acc[key].entries.push(entry);
    return acc;
  }, {});

  const sortedDateKeys = Object.keys(groupedEntries).sort((a, b) => {
    return groupedEntries[b].entries[0].timestamp - groupedEntries[a].entries[0].timestamp;
  });

  return (
    <div className="min-h-screen bg-background">
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(124,58,237,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[480px] mx-auto px-4 py-5 space-y-4">
        <header className="flex items-center gap-3 pt-1">
          <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0"
            style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.1), 0 4px 12px rgba(0,0,0,0.4)" }}>
            <img src={iconPath} alt="Baby Track" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 data-testid="text-app-title" className="text-base font-black text-white tracking-tight leading-tight">
              Baby Track
            </h1>
            <p className="text-xs text-white/40">
              <span data-testid="text-family-code" className="font-mono font-bold text-violet-400">{familyCode}</span>
              <span className="mx-1.5 text-white/20">·</span>
              <span data-testid="text-user-name" className="text-white/50">{name}</span>
            </p>
          </div>
          <div className="flex items-center gap-0.5">
            <button
              data-testid="button-about"
              onClick={() => setLocation("/about")}
              className="p-2 rounded-xl text-white/30 hover:text-white/70 hover:bg-white/5 transition-colors"
              title="About"
            >
              <Info className="w-4 h-4" />
            </button>
            <button
              data-testid="button-refresh"
              onClick={() => refetch()}
              className="p-2 rounded-xl text-white/30 hover:text-white/70 hover:bg-white/5 transition-colors"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
            </button>
            <button
              data-testid="button-logout"
              onClick={onLogout}
              className="p-2 rounded-xl text-white/30 hover:text-white/70 hover:bg-white/5 transition-colors"
              title="Leave family"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        <BottleTimer entries={entries} />

        <div className="space-y-3">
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

          <div className="rounded-2xl border border-white/8 bg-white/[0.04] overflow-hidden">
            <button
              data-testid="button-toggle-custom"
              onClick={handleToggleCustom}
              className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-white/5 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/20 flex items-center justify-center flex-shrink-0">
                <PenLine className="w-4 h-4 text-violet-400" />
              </div>
              <div className="flex-1">
                <span className="text-sm font-bold text-white/80">Custom note</span>
                <p className="text-xs text-white/35">Medicine, bath, weigh-in, anything else…</p>
              </div>
              <Plus className={`w-4 h-4 text-white/25 transition-transform duration-200 ${showCustom ? "rotate-45" : ""}`} />
            </button>

            {showCustom && (
              <div className="px-4 pb-4 border-t border-white/5">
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
                    className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-violet-500/40 transition"
                  />
                  <button
                    data-testid="button-log-custom"
                    onClick={handleCustomSubmit}
                    disabled={!customText.trim() || addMutation.isPending}
                    className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold disabled:opacity-40 transition-all active:scale-95 flex-shrink-0 btn-glow-violet"
                  >
                    Log
                  </button>
                </div>
                <p className="text-xs text-white/25 mt-2">{customText.length}/100</p>
              </div>
            )}
          </div>
        </div>

        <TodaySummary entries={entries} />

        {isLoading ? (
          <div className="text-center py-10 text-white/30 text-sm">Loading entries…</div>
        ) : sortedDateKeys.length > 0 ? (
          <div className="space-y-4 pb-6">
            {sortedDateKeys.map(key => (
              <DateGroup
                key={key}
                date={groupedEntries[key].label}
                entries={groupedEntries[key].entries}
                onDelete={id => deleteMutation.mutate(id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-white/20">
            <p className="text-sm font-medium">No entries yet</p>
            <p className="text-xs mt-1">Tap a button above to log the first one</p>
          </div>
        )}
      </div>
    </div>
  );
}
