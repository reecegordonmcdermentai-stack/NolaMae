import EntryCard from "../EntryCard";

export default function EntryCardExample() {
  const entries = [
    { id: "1", type: "bottle" as const, timestamp: Date.now() - 3600000 },
    { id: "2", type: "nappy" as const, timestamp: Date.now() - 7200000 },
  ];

  return (
    <div className="space-y-2 max-w-md mx-auto p-4">
      {entries.map((entry) => (
        <EntryCard
          key={entry.id}
          entry={entry}
          onDeleteClick={(id) => console.log("Delete clicked:", id)}
        />
      ))}
    </div>
  );
}
