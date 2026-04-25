import EntryCard from "./EntryCard";
import { type Entry } from "@shared/schema";

interface DateGroupProps {
  date: string;
  entries: Entry[];
  onDelete: (id: string) => void;
}

export default function DateGroup({ date, entries, onDelete }: DateGroupProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <div className="h-px flex-1" style={{ backgroundColor: "#EDE4D8" }} />
        <h3
          data-testid={`text-date-${date}`}
          className="text-[10px] font-bold uppercase tracking-[0.12em] flex-shrink-0"
          style={{ color: "#C7B08A" }}
        >
          {date}
        </h3>
        <div className="h-px flex-1" style={{ backgroundColor: "#EDE4D8" }} />
      </div>
      <div className="space-y-2">
        {entries.map((entry) => (
          <EntryCard key={entry.id} entry={entry} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}
