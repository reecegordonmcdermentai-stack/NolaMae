import TodaySummary from "../TodaySummary";

export default function TodaySummaryExample() {
  return (
    <div className="max-w-md mx-auto p-4">
      <TodaySummary bottleCount={5} nappyCount={3} />
    </div>
  );
}
