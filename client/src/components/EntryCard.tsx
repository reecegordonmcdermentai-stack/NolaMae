import { useState } from "react";
import { Trash2, Clock, User, FileText } from "lucide-react";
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

  const accentColor = isBottle
    ? "border-l-sky-500 bg-sky-500/8"
    : isNappy
    ? "border-l-amber-500 bg-amber-500/8"
    : "border-l-violet-500 bg-violet-500/8";

  const iconColor = isBottle ? "text-sky-400" : isNappy ? "text-amber-400" : "text-violet-400";
  const iconBg = isBottle ? "bg-sky-500/15" : isNappy ? "bg-amber-500/15" : "bg-violet-500/15";
  const labelColor = isBottle ? "text-sky-300" : isNappy ? "text-amber-300" : "text-violet-300";

  return (
    <div
      data-testid={`entry-${entry.type}-${entry.id}`}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border-l-[3px] border border-white/5 transition-all duration-200 ${accentColor}`}
    >
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${iconBg}`}>
        {isBottle ? (
          <svg viewBox="0 0 24 24" fill="none" style={{ width: 16, height: 16 }} className={iconColor} stroke="currentColor" strokeWidth={2}>
            <path d="M8 3h8M9 3v2a2 2 0 0 0-.5 1.3L8 10v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-9l-.5-3.7A2 2 0 0 0 15 5V3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 14h8" strokeLinecap="round" />
          </svg>
        ) : isNappy ? (
          <svg viewBox="0 0 24 24" fill="none" style={{ width: 16, height: 16 }} className={iconColor} stroke="currentColor" strokeWidth={2}>
            <path d="M3 9c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeLinecap="round" />
          </svg>
        ) : (
          <FileText style={{ width: 16, height: 16 }} className={iconColor} />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold truncate leading-tight ${labelColor}`}>
          {isBottle ? "Bottle" : isNappy ? "Nappy" : entry.type}
        </p>
        <div className="flex items-center gap-2.5 mt-0.5">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-white/30" />
            <span className="text-xs text-white/40">{formattedTime}</span>
          </div>
          {entry.loggedBy && (
            <div className="flex items-center gap-1">
              <User className="w-3 h-3 text-white/30" />
              <span data-testid={`text-logged-by-${entry.id}`} className="text-xs text-white/40">{entry.loggedBy}</span>
            </div>
          )}
        </div>
      </div>

      {showConfirm ? (
        <div className="flex items-center gap-1.5">
          <button
            data-testid={`button-delete-yes-${entry.id}`}
            onClick={() => onDelete(entry.id)}
            className="h-7 px-2.5 text-xs font-semibold rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500/30 transition-colors"
          >
            Remove
          </button>
          <button
            data-testid={`button-delete-no-${entry.id}`}
            onClick={() => setShowConfirm(false)}
            className="h-7 px-2.5 text-xs font-semibold rounded-lg bg-white/5 text-white/50 border border-white/10 hover:bg-white/10 transition-colors"
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          data-testid={`button-delete-${entry.id}`}
          onClick={() => setShowConfirm(true)}
          className="p-1.5 rounded-lg text-white/20 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
          aria-label="Delete entry"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
