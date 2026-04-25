import { useState, useEffect } from "react";
import { Bell, BellOff, Droplets } from "lucide-react";
import { type Entry } from "@shared/schema";

interface BottleTimerProps {
  entries: Entry[];
}

type StatusKey = "empty" | "recent" | "soon" | "due";

function getBottleStatus(lastBottleTimestamp: number | null): {
  key: StatusKey;
  label: string;
  sublabel: string;
  gradient: string;
  dotColor: string;
} {
  if (!lastBottleTimestamp) {
    return {
      key: "empty",
      label: "No feeds logged yet",
      sublabel: "Tap Bottle below to log the first one",
      gradient: "from-slate-800 to-slate-900",
      dotColor: "bg-slate-500",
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
      key: "recent",
      label: "Recently fed",
      sublabel: `Last bottle ${timeStr}`,
      gradient: "from-emerald-600 via-teal-600 to-cyan-700",
      dotColor: "bg-emerald-400",
    };
  }
  if (minutesSince < 180) {
    const minsLeft = 180 - minutesSince;
    return {
      key: "soon",
      label: "Feed coming up",
      sublabel: `Last bottle ${timeStr} — next likely in ${minsLeft}m`,
      gradient: "from-amber-500 via-orange-500 to-yellow-600",
      dotColor: "bg-amber-300",
    };
  }
  return {
    key: "due",
    label: "Bottle may be due",
    sublabel: `Last bottle ${timeStr} — worth checking`,
    gradient: "from-rose-600 via-pink-600 to-red-700",
    dotColor: "bg-rose-400",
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
    if (notifEnabled) { setNotifEnabled(false); return; }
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
      new Notification("Baby Track", {
        body: "It's been 3 hours since the last bottle — might be time for another!",
        icon: "/icon-192.png",
      });
    }, msUntil3h);
    return () => clearTimeout(t);
  }, [notifEnabled, lastBottle]);

  return (
    <div className={`rounded-2xl bg-gradient-to-br ${status.gradient} p-4 relative overflow-hidden`}
      style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.3)" }}>
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 blur-2xl"
        style={{ background: "radial-gradient(circle, white 0%, transparent 70%)", transform: "translate(20%, -30%)" }} />

      <div className="flex items-center gap-3 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center flex-shrink-0">
          <Droplets className="w-5 h-5 text-white" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${status.dotColor} animate-pulse flex-shrink-0`} />
            <p data-testid="text-bottle-status" className="font-bold text-base text-white leading-tight">
              {status.label}
            </p>
          </div>
          <p className="text-xs text-white/70 mt-0.5 leading-relaxed">
            {status.sublabel}
          </p>
        </div>

        {notifSupported && (
          <button
            data-testid="button-notifications"
            onClick={handleNotifToggle}
            title={notifEnabled ? "Disable 3-hour reminders" : "Enable 3-hour reminders"}
            className={`p-2 rounded-xl transition-colors flex-shrink-0 ${notifEnabled ? "bg-white/20 text-white" : "bg-white/10 text-white/50 hover:text-white hover:bg-white/20"}`}
          >
            {notifEnabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
          </button>
        )}
      </div>
    </div>
  );
}
