import { Card } from "@/components/ui/card";
import EntryCard, { type Entry } from "./EntryCard";

interface DateGroupProps {
  date: string;
  entries: Entry[];
  onDeleteClick: (id: string) => void;
}

export default function DateGroup({ date, entries, onDeleteClick }: DateGroupProps) {
  return (
    <Card className="p-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
      <h3 
        data-testid={`text-date-${date}`}
        className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3"
      >
        {date}
      </h3>
      <div className="space-y-2">
        {entries.map((entry) => (
          <EntryCard 
            key={entry.id} 
            entry={entry} 
            onDeleteClick={onDeleteClick}
          />
        ))}
      </div>
    </Card>
  );
}
