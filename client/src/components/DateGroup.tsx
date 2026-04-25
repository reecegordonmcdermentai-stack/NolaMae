import { Card } from "@/components/ui/card";
import EntryCard from "./EntryCard";
import { type Entry } from "@shared/schema";

interface DateGroupProps {
  date: string;
  entries: Entry[];
  onDelete: (id: string) => void;
}

export default function DateGroup({ date, entries, onDelete }: DateGroupProps) {
  return (
    <Card className="p-4 border border-card-border bg-card shadow-xs">
      <h3
        data-testid={`text-date-${date}`}
        className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3"
      >
        {date}
      </h3>
      <div className="space-y-2">
        {entries.map((entry) => (
          <EntryCard
            key={entry.id}
            entry={entry}
            onDelete={onDelete}
          />
        ))}
      </div>
    </Card>
  );
}
