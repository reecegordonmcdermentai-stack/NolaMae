import { Baby, Droplets } from "lucide-react";
import { Card } from "@/components/ui/card";

interface TodaySummaryProps {
  bottleCount: number;
  nappyCount: number;
}

export default function TodaySummary({ bottleCount, nappyCount }: TodaySummaryProps) {
  return (
    <Card className="p-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
      <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3 text-center">
        Today's Summary
      </h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mb-2">
            <Baby className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <span data-testid="text-bottle-count" className="text-3xl font-bold text-gray-800 dark:text-gray-100">
            {bottleCount}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">Bottles</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center mb-2">
            <span className="text-2xl">💩</span>
          </div>
          <span data-testid="text-nappy-count" className="text-3xl font-bold text-gray-800 dark:text-gray-100">
            {nappyCount}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">Nappies</span>
        </div>
      </div>
    </Card>
  );
}
