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

const iconPath = "/logo.png";

interface HomeProps {
  name: string;
  familyCode: string;
  onLogout: () => void;
}

function formatTimeSince(ts: number | null): string {
  if (!ts) return "";
  const m = Math.floor((Date.now() - ts) / 60000);
  const h = Math.floor(m / 60);
  const rm = m % 60;
  if (m < 1) return "Just now";
  if (h === 0) return `${m}m ago`;
  if (rm === 0) return `${h}h ago`;
  return `${h}h ${rm}m ago`;
}

function formatDateLabel(ts: number): string {
  const d = new Date(ts);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const isToday = d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
  const isYesterday = d.getDate() === yesterday.getDate() && d.getMonth() === yesterday.getMonth() && d.getFullYear() === yesterday.getFullYear();
  if (isToday) return "Today";
  if (isYesterday) return "Yesterday";
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

function getDateKey(ts: number): string {
  const d = new Date(ts);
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
      onSuccess: () => { setCustomText(""); setShowCustom(false); },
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

  const lastBottleTs = entries.find(e => e.type === "bottle")?.timestamp ?? null;
  const lastNappyTs = entries.find(e => e.type === "nappy")?.timestamp ?? null;

  const bottleSublabel = lastBottleTs
    ? `Last feed ${formatTimeSince(lastBottleTs)}`
    : "Nothing logged yet today";
  const nappySublabel = lastNappyTs
    ? `Last change ${formatTimeSince(lastNappyTs)}`
    : "Nothing logged yet today";

  const groupedEntries = entries.reduce<Record<string, { label: string; entries: Entry[] }>>((acc, entry) => {
    const key = getDateKey(entry.timestamp);
    if (!acc[key]) acc[key] = { label: formatDateLabel(entry.timestamp), entries: [] };
    acc[key].entries.push(entry);
    return acc;
  }, {});

  const sortedDateKeys = Object.keys(groupedEntries).sort(
    (a, b) => groupedEntries[b].entries[0].timestamp - groupedEntries[a].entries[0].timestamp
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-[480px] mx-auto">

        {/* ── HERO ── */}
        <div className="px-5 pt-5 pb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-xl overflow-hidden flex-shrink-0"
                style={{
                  background: "#FDFAF6",
                  boxShadow: "0 1px 4px rgba(58,49,44,0.15), 0 0 0 1px rgba(196,162,104,0.18)",
                }}
              >
                <img src={iconPath} alt="Nola Moments" className="w-full h-full object-contain" />
              </div>
            </div>
            <div className="flex items-center gap-0.5">
              <button
                data-testid="button-about"
                onClick={() => setLocation("/about")}
                className="p-2 rounded-xl transition-colors"
                style={{ color: "#C7B08A" }}
                title="About"
              >
                <Info style={{ width: 17, height: 17 }} />
              </button>
              <button
                data-testid="button-refresh"
                onClick={() => refetch()}
                className="p-2 rounded-xl transition-colors"
                style={{ color: "#C7B08A" }}
                title="Refresh"
              >
                <RefreshCw style={{ width: 17, height: 17 }} className={isLoading ? "animate-spin" : ""} />
              </button>
              <button
                data-testid="button-logout"
                onClick={onLogout}
                className="p-2 rounded-xl transition-colors"
                style={{ color: "#C7B08A" }}
                title="Leave family"
              >
                <LogOut style={{ width: 17, height: 17 }} />
              </button>
            </div>
          </div>

          <h1
            data-testid="text-app-title"
            className="font-serif leading-tight mb-1"
            style={{ fontSize: 40, color: "#3A312C", fontFamily: "'Instrument Serif', Georgia, serif", fontWeight: 400 }}
          >
            Nola Moments
          </h1>
          <p className="text-[12px] font-medium mb-5" style={{ color: "#9A8A82" }}>
            <span data-testid="text-family-code" className="font-mono font-semibold" style={{ color: "#7A6860" }}>{familyCode}</span>
            <span className="mx-1.5" style={{ color: "#D8CDC1" }}>·</span>
            <span data-testid="text-user-name">{name}</span>
          </p>

          <BottleTimer entries={entries} />
        </div>

        {/* ── DIVIDER ── */}
        <div className="mx-5 h-px" style={{ backgroundColor: "#EDE4D8" }} />

        {/* ── ACTION CARDS ── */}
        <div className="px-5 py-5 space-y-3">
          <ActionButton
            type="bottle"
            sublabel={bottleSublabel}
            onClick={() => addMutation.mutate("bottle")}
            disabled={addMutation.isPending}
          />
          <ActionButton
            type="nappy"
            sublabel={nappySublabel}
            onClick={() => addMutation.mutate("nappy")}
            disabled={addMutation.isPending}
          />

          <div
            className="w-full rounded-2xl overflow-hidden"
            style={{ backgroundColor: "#F3F0F9", border: "1px solid #D4CAEC" }}
          >
            <button
              data-testid="button-toggle-custom"
              onClick={handleToggleCustom}
              className="w-full flex items-center gap-4 px-5 py-4 text-left transition-all"
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "#E7E1F0", border: "1px solid #D4CAEC" }}
              >
                <PenLine style={{ width: 18, height: 18, color: "#5A4478" }} />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-[15px] text-[#3A312C]">Add a care note</p>
                <p className="text-xs mt-0.5" style={{ color: "#8A7A72" }}>Medicine, bath, weigh-in, anything else…</p>
              </div>
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-200"
                style={{
                  backgroundColor: "#E7E1F0",
                  border: "1px solid #D4CAEC",
                  transform: showCustom ? "rotate(45deg)" : "rotate(0deg)",
                }}
              >
                <Plus style={{ width: 14, height: 14, color: "#5A4478" }} strokeWidth={2.5} />
              </div>
            </button>

            {showCustom && (
              <div className="px-5 pb-5" style={{ borderTop: "1px solid #D4CAEC" }}>
                <div className="pt-4 flex gap-2">
                  <input
                    ref={customInputRef}
                    data-testid="input-custom-note"
                    type="text"
                    value={customText}
                    onChange={e => setCustomText(e.target.value)}
                    onKeyDown={handleCustomKeyDown}
                    placeholder="e.g. Medicine 2.5ml, bath time, weighed 4.2kg…"
                    maxLength={100}
                    className="flex-1 rounded-xl px-3 py-2.5 text-sm text-[#3A312C] placeholder:text-[#B4A898] focus:outline-none focus:ring-2 transition"
                    style={{
                      backgroundColor: "#EDE4D8",
                      border: "1px solid #D8CDC1",
                      focusRingColor: "#C7B08A",
                    }}
                    onFocus={e => (e.currentTarget.style.borderColor = "#C7B08A")}
                    onBlur={e => (e.currentTarget.style.borderColor = "#D8CDC1")}
                  />
                  <button
                    data-testid="button-log-custom"
                    onClick={handleCustomSubmit}
                    disabled={!customText.trim() || addMutation.isPending}
                    className="px-4 py-2.5 rounded-xl text-sm font-semibold flex-shrink-0 transition-all active:scale-95 disabled:opacity-40"
                    style={{ backgroundColor: "#3A312C", color: "#FBF8F4" }}
                  >
                    Log
                  </button>
                </div>
                <p className="text-[11px] mt-2" style={{ color: "#B4A898" }}>{customText.length}/100</p>
              </div>
            )}
          </div>
        </div>

        {/* ── TODAY ── */}
        <div className="px-5 pb-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] mb-3" style={{ color: "#C7B08A" }}>Today</p>
          <TodaySummary entries={entries} />
        </div>

        {/* ── DIVIDER ── */}
        <div className="mx-5 h-px" style={{ backgroundColor: "#EDE4D8" }} />

        {/* ── TIMELINE ── */}
        <div className="px-5 pt-5 pb-10">
          {isLoading ? (
            <p className="text-center py-8 text-sm" style={{ color: "#B4A898" }}>Loading…</p>
          ) : sortedDateKeys.length > 0 ? (
            <div className="space-y-5">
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
            <div className="text-center py-10">
              <p className="text-sm font-medium" style={{ color: "#B4A898" }}>Nothing logged yet</p>
              <p className="text-xs mt-1" style={{ color: "#C7B08A" }}>Use the cards above to log a feed or nappy change</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
