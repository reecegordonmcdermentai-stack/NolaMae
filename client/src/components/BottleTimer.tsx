import { useState, useEffect } from "react";
import { Clock, Bell, BellOff } from "lucide-react";
import { Card } from "@/components/ui/card";
import { type Entry } from "@shared/schema";

interface BottleTimerProps {
  entries: Entry[];
}

function getBottleStatus(lastBottleTimestamp: number | null): {
  label: string;
  sublabel: string;
  color: string;
  bgColor: string;
  borderColor: string;
} {
  if (!lastBottleTimestamp) {
    return {
      label: "No feeds logged yet",
      sublabel: "Tap Bottle below to log the first one",
      color: "text-muted-foreground",
      bgColor: "bg-muted/40",
      borderColor: "border-border",
    };
  }

  const minutesSince = Math.floor((Date.now() - lastBottleTimestamp) / 60000);
  const hours = Math.floor(minutesSince / 60);
  const mins = minutesSince % 60;
  const timeStr = hours > 0
    ? mins > 0 ? `${hours}h ${mins}m ago` : `${hours}h ago`
    : `${minutesSince}m ago`;

  if (minutesSince < 120) {
    return {
      label: "Recently fed",
      sublabel: `Last bottle ${timeStr}`,
      color: "text-emerald-700 dark:text-emerald-400",
      bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
      borderColor: "border-emerald-200 dark:border-emerald-800",
    };
  }
  if (minutesSince < 180) {
    return {
      label: "Coming up soon",
      sublabel: `Last bottle ${timeStr} — next feed likely in ${180 - minutesSince}m`,
      color: "text-amber-700 dark:text-amber-400",
      bgColor: "bg-amber-50 dark:bg-amber-950/30",
      borderColor: "border-amber-200 dark:border-amber-800",
    };
  }
  return {
    label: "Bottle may be due",
    sublabel: `Last bottle ${timeStr}`,
    color: "text-rose-700 dark:text-rose-400",
    bgColor: "bg-rose-50 dark:bg-rose-950/30",
    borderColor: "border-rose-200 dark:border-rose-800",
  };
}

function requestNotifications(onGranted: () => void) {
  if (!("Notification" in window)) return;
  Notification.requestPermission().then(perm => {
    if (perm === "granted") onGranted();
  });
}

export default function BottleTimer({ entries }: BottleTimerProps) {
  const [, setTick] = useState(0);
  const [notifEnabled, setNotifEnabled] = useState(false);
  const [notifSupported] = useState("Notification" in window);
  const notifPermission = typeof window !== "undefined" && "Notification" in window
    ? Notification.permission
    : "default";

  useEffect(() => {
    const iv = setInterval(() => setTick(t => t + 1), 30000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (notifPermission === "granted") setNotifEnabled(true);
  }, [notifPermission]);

  const bottles = entries.filter(e => e.type === "bottle");
  const lastBottle = bottles.length > 0 ? bottles[0].timestamp : null;

  const status = getBottleStatus(lastBottle);

  const handleNotifToggle = () => {
    if (notifEnabled) {
      setNotifEnabled(false);
      return;
    }
    if (notifPermission === "granted") {
      setNotifEnabled(true);
    } else {
      requestNotifications(() => setNotifEnabled(true));
    }
  };

  useEffect(() => {
    if (!notifEnabled || !lastBottle) return;
    const msUntil3h = lastBottle + 3 * 60 * 60 * 1000 - Date.now();
    if (msUntil3h <= 0) return;
    const t = setTimeout(() => {
      new Notification("That Time Again", {
        body: "It's been 3 hours since the last bottle — might be time for another!",
        icon: "/icon-192.png",
      });
    }, msUntil3h);
    return () => clearTimeout(t);
  }, [notifEnabled, lastBottle]);

  return (
    <Card className={`p-4 border ${status.bgColor} ${status.borderColor} shadow-xs`}>
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${status.bgColor} border ${status.borderColor}`}>
          <Clock className={`w-4.5 h-4.5 ${status.color}`} style={{ width: 18, height: 18 }} />
        </div>
        <div className="flex-1 min-w-0">
          <p data-testid="text-bottle-status" className={`font-semibold text-sm ${status.color}`}>
            {status.label}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
            {status.sublabel}
          </p>
        </div>
        {notifSupported && (
          <button
            data-testid="button-notifications"
            onClick={handleNotifToggle}
            title={notifEnabled ? "Disable 3-hour reminders" : "Enable 3-hour reminders"}
            className={`p-2 rounded-lg transition-colors flex-shrink-0 ${notifEnabled ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}
          >
            {notifEnabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
          </button>
        )}
      </div>
    </Card>
  );
}
