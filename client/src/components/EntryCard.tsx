import { useState } from "react";
import { Trash2, Clock, User, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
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

  const time = new Date(entry.timestamp);
  const formattedTime = time.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const colorClasses = isBottle
    ? "bg-blue-50/50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900/40"
    : isNappy
    ? "bg-amber-50/50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900/40"
    : "bg-violet-50/50 dark:bg-violet-950/20 border-violet-100 dark:border-violet-900/40";

  const iconBg = isBottle
    ? "bg-blue-100 dark:bg-blue-900/40"
    : isNappy
    ? "bg-amber-100 dark:bg-amber-900/40"
    : "bg-violet-100 dark:bg-violet-900/40";

  const labelColor = isBottle
    ? "text-blue-700 dark:text-blue-300"
    : isNappy
    ? "text-amber-700 dark:text-amber-300"
    : "text-violet-700 dark:text-violet-300";

  return (
    <div
      data-testid={`entry-${entry.type}-${entry.id}`}
      className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 ${colorClasses}`}
    >
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg}`}>
        {isBottle ? (
          <svg viewBox="0 0 24 24" fill="none" style={{ width: 18, height: 18 }} className="text-blue-600 dark:text-blue-400" stroke="currentColor" strokeWidth={1.8}>
            <path d="M8 3h8M9 3v2a2 2 0 0 0-.5 1.3L8 10v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-9l-.5-3.7A2 2 0 0 0 15 5V3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 14h8" strokeLinecap="round" />
          </svg>
        ) : isNappy ? (
          <svg viewBox="0 0 24 24" fill="none" style={{ width: 18, height: 18 }} className="text-amber-600 dark:text-amber-400" stroke="currentColor" strokeWidth={1.8}>
            <path d="M3 9c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeLinecap="round" />
          </svg>
        ) : (
          <FileText style={{ width: 18, height: 18 }} className="text-violet-600 dark:text-violet-400" />
        )}
      </div>

      <div className="flex flex-col flex-1 min-w-0">
        <span className={`text-sm font-medium truncate ${labelColor}`}>
          {isBottle ? "Bottle" : isNappy ? "Nappy" : entry.type}
        </span>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{formattedTime}</span>
          </div>
          {entry.loggedBy && (
            <div className="flex items-center gap-1">
              <User className="w-3 h-3 text-muted-foreground" />
              <span data-testid={`text-logged-by-${entry.id}`} className="text-xs text-muted-foreground">{entry.loggedBy}</span>
            </div>
          )}
        </div>
      </div>

      {showConfirm ? (
        <div className="flex items-center gap-1.5">
          <Button
            data-testid={`button-delete-yes-${entry.id}`}
            size="sm"
            variant="destructive"
            onClick={() => onDelete(entry.id)}
            className="h-7 px-2.5 text-xs"
          >
            Remove
          </Button>
          <Button
            data-testid={`button-delete-no-${entry.id}`}
            size="sm"
            variant="outline"
            onClick={() => setShowConfirm(false)}
            className="h-7 px-2.5 text-xs"
          >
            Cancel
          </Button>
        </div>
      ) : (
        <button
          data-testid={`button-delete-${entry.id}`}
          onClick={() => setShowConfirm(true)}
          className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          aria-label="Delete entry"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
