import { useState } from "react";
import { Baby, Trash2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface Entry {
  id: string;
  type: "bottle" | "nappy";
  timestamp: number;
}

interface EntryCardProps {
  entry: Entry;
  onDelete: (id: string) => void;
}

export default function EntryCard({ entry, onDelete }: EntryCardProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const isBottle = entry.type === "bottle";
  const time = new Date(entry.timestamp);
  const formattedTime = time.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      data-testid={`entry-${entry.type}-${entry.id}`}
      className={`
        flex items-center gap-3 p-3 rounded-lg
        transition-all duration-200 ease-out
        ${isBottle 
          ? "bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-400" 
          : "bg-amber-50 dark:bg-amber-900/30 border-l-4 border-amber-400"
        }
      `}
    >
      <div className={`
        w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0
        ${isBottle 
          ? "bg-blue-100 dark:bg-blue-800/50" 
          : "bg-amber-100 dark:bg-amber-800/50"
        }
      `}>
        {isBottle ? (
          <Baby className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        ) : (
          <span className="text-lg">💩</span>
        )}
      </div>
      
      <div className="flex flex-col flex-1 min-w-0">
        <span className={`text-sm font-medium ${isBottle ? "text-blue-700 dark:text-blue-300" : "text-amber-700 dark:text-amber-300"}`}>
          {isBottle ? "Bottle" : "Nappy"}
        </span>
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-sm text-gray-600 dark:text-gray-300">
            {formattedTime}
          </span>
        </div>
      </div>
      
      {showConfirm ? (
        <div className="flex items-center gap-2">
          <Button
            data-testid={`button-delete-yes-${entry.id}`}
            size="sm"
            variant="destructive"
            onClick={() => onDelete(entry.id)}
            className="h-8 px-3"
          >
            Yes
          </Button>
          <Button
            data-testid={`button-delete-no-${entry.id}`}
            size="sm"
            variant="outline"
            onClick={() => setShowConfirm(false)}
            className="h-8 px-3"
          >
            No
          </Button>
        </div>
      ) : (
        <button
          data-testid={`button-delete-${entry.id}`}
          onClick={() => setShowConfirm(true)}
          className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
          aria-label="Delete entry"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
