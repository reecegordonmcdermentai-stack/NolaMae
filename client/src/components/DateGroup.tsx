import EntryCard from "./EntryCard";
import { type Entry } from "@shared/schema";

interface DateGroupProps {
  date: string;
  entries: Entry[];
  onDelete: (id: string) => void;
}

export default function DateGroup({ date, entries, onDelete }: DateGroupProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-3 px-1">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <h3
          data-testid={`text-date-${date}`}
          className="text-xs font-bold text-white/35 uppercase tracking-widest flex-shrink-0"
        >
          {date}
        </h3>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>
      <div className="space-y-1.5">
        {entries.map((entry) => (
          <EntryCard
            key={entry.id}
            entry={entry}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
