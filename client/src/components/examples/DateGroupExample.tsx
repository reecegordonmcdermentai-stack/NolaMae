import DateGroup from "../DateGroup";

export default function DateGroupExample() {
  const entries = [
    { id: "1", type: "bottle" as const, timestamp: Date.now() - 3600000 },
    { id: "2", type: "nappy" as const, timestamp: Date.now() - 7200000 },
    { id: "3", type: "bottle" as const, timestamp: Date.now() - 10800000 },
  ];

  return (
    <div className="max-w-md mx-auto p-4">
      <DateGroup
        date="14 Dec"
        entries={entries}
        onDeleteClick={(id) => console.log("Delete clicked:", id)}
      />
    </div>
  );
}
