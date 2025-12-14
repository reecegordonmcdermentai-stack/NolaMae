import TodaySummary from "../TodaySummary";

export default function TodaySummaryExample() {
  const mockEntries = [
    { id: "1", type: "bottle" as const, timestamp: Date.now() - 3600000 },
    { id: "2", type: "nappy" as const, timestamp: Date.now() - 7200000 },
    { id: "3", type: "bottle" as const, timestamp: Date.now() - 10800000 },
  ];

  return (
    <div className="max-w-md mx-auto p-4">
      <TodaySummary bottleCount={2} nappyCount={1} entries={mockEntries} />
    </div>
  );
}
