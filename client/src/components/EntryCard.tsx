import { useState } from "react";
import { Trash2, Clock, User, PenLine } from "lucide-react";
import { type Entry } from "@shared/schema";

interface EntryCardProps {
  entry: Entry;
  onDelete: (id: string) => void;
}

export default function EntryCard({ entry, onDelete }: EntryCardProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const isBottle = entry.type === "bottle";
  const isNappy = entry.type === "nappy";
  const isCustom = !isBottle && !isNappy;

  const formattedTime = new Date(entry.timestamp).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const cfg = isBottle
    ? { borderColor: "#B8D0E8", iconBg: "#DCE8F3", iconBorder: "#C5DCF0", iconColor: "#2B5F82", labelColor: "#2B5F82", label: "Bottle" }
    : isNappy
    ? { borderColor: "#D4B090", iconBg: "#EBC9AD", iconBorder: "#E5C5A0", iconColor: "#7A4A26", labelColor: "#7A4A26", label: "Nappy change" }
    : { borderColor: "#D4CAEC", iconBg: "#E7E1F0", iconBorder: "#D4CAEC", iconColor: "#5A4478", labelColor: "#5A4478", label: entry.type };

  return (
    <div
      data-testid={`entry-${entry.type}-${entry.id}`}
      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-card transition-all duration-150"
      style={{
        border: `1px solid ${cfg.borderColor}`,
        boxShadow: "0 1px 3px rgba(58,49,44,0.06)",
      }}
    >
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: cfg.iconBg, border: `1px solid ${cfg.iconBorder}` }}
      >
        {isBottle ? (
          <svg viewBox="0 0 24 24" fill="none" style={{ width: 15, height: 15, color: cfg.iconColor }} stroke="currentColor" strokeWidth={1.8}>
            <path d="M8 3h8M9 3v2a2 2 0 0 0-.5 1.3L8 10v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-9l-.5-3.7A2 2 0 0 0 15 5V3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 14h8" strokeLinecap="round" />
          </svg>
        ) : isNappy ? (
          <svg viewBox="0 0 24 24" fill="none" style={{ width: 15, height: 15, color: cfg.iconColor }} stroke="currentColor" strokeWidth={1.8}>
            <path d="M3 9c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeLinecap="round" />
          </svg>
        ) : (
          <PenLine style={{ width: 14, height: 14, color: cfg.iconColor }} />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-semibold truncate" style={{ color: cfg.labelColor }}>
          {cfg.label}
        </p>
        <div className="flex items-center gap-2.5 mt-0.5">
          <div className="flex items-center gap-1">
            <Clock style={{ width: 11, height: 11, color: "#B4A898" }} />
            <span className="text-[11px]" style={{ color: "#B4A898" }}>{formattedTime}</span>
          </div>
          {entry.loggedBy && (
            <div className="flex items-center gap-1">
              <User style={{ width: 11, height: 11, color: "#B4A898" }} />
              <span data-testid={`text-logged-by-${entry.id}`} className="text-[11px]" style={{ color: "#B4A898" }}>{entry.loggedBy}</span>
            </div>
          )}
        </div>
      </div>

      {showConfirm ? (
        <div className="flex items-center gap-1.5">
          <button
            data-testid={`button-delete-yes-${entry.id}`}
            onClick={() => onDelete(entry.id)}
            className="h-7 px-2.5 text-[11px] font-semibold rounded-lg transition-colors"
            style={{ backgroundColor: "#F0E0DA", border: "1px solid #DFC0B5", color: "#7A3C30" }}
          >
            Remove
          </button>
          <button
            data-testid={`button-delete-no-${entry.id}`}
            onClick={() => setShowConfirm(false)}
            className="h-7 px-2.5 text-[11px] font-semibold rounded-lg transition-colors"
            style={{ backgroundColor: "#EDE4D8", border: "1px solid #D8CDC1", color: "#514740" }}
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          data-testid={`button-delete-${entry.id}`}
          onClick={() => setShowConfirm(true)}
          className="p-1.5 rounded-lg transition-colors"
          style={{ color: "#D8CDC1" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#B56050")}
          onMouseLeave={e => (e.currentTarget.style.color = "#D8CDC1")}
          aria-label="Delete entry"
        >
          <Trash2 style={{ width: 14, height: 14 }} />
        </button>
      )}
    </div>
  );
}
