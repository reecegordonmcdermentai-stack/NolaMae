import { useState, useEffect } from "react";
import { Bell, BellOff } from "lucide-react";
import { type Entry } from "@shared/schema";

interface BottleTimerProps {
  entries: Entry[];
}

type StatusKey = "empty" | "recent" | "soon" | "due";

interface StatusStyle {
  key: StatusKey;
  label: string;
  sublabel: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
  dotColor: string;
}

function getBottleStatus(lastBottleTimestamp: number | null): StatusStyle {
  if (!lastBottleTimestamp) {
    return {
      key: "empty",
      label: "No feeds logged yet",
      sublabel: "Tap Log bottle below to begin",
      pillBg: "#EDE4D8",
      pillBorder: "#D8CDC1",
      pillText: "#514740",
      dotColor: "#C7B08A",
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
      pillBg: "#E4EFE6",
      pillBorder: "#C2D9C5",
      pillText: "#2D5E40",
      dotColor: "#5B9E6E",
    };
  }
  if (minutesSince < 180) {
    const minsLeft = 180 - minutesSince;
    return {
      key: "soon",
      label: "Feed coming up",
      sublabel: `Last bottle ${timeStr} — next likely in ${minsLeft}m`,
      pillBg: "#F3E7C8",
      pillBorder: "#E0CC96",
      pillText: "#7A5C2A",
      dotColor: "#C49A30",
    };
  }
  return {
    key: "due",
    label: "Bottle may be due",
    sublabel: `Last bottle ${timeStr}`,
    pillBg: "#F0E0DA",
    pillBorder: "#DFC0B5",
    pillText: "#7A3C30",
    dotColor: "#B56050",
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
      new Notification("Nola Moments", {
        body: "It's been 3 hours since the last bottle — might be time for another!",
        icon: "/icon-192.png",
      });
    }, msUntil3h);
    return () => clearTimeout(t);
  }, [notifEnabled, lastBottle]);

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        <div
          data-testid="text-bottle-status"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[13px] font-medium flex-shrink-0"
          style={{
            backgroundColor: status.pillBg,
            border: `1px solid ${status.pillBorder}`,
            color: status.pillText,
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: status.dotColor }}
          />
          {status.label}
        </div>
        <span className="text-xs truncate" style={{ color: "#8A7A72" }}>{status.sublabel}</span>
      </div>

      {notifSupported && (
        <button
          data-testid="button-notifications"
          onClick={handleNotifToggle}
          title={notifEnabled ? "Disable 3-hour reminders" : "Enable 3-hour reminders"}
          className="w-8 h-8 rounded-full flex items-center justify-center transition-colors flex-shrink-0"
          style={{
            backgroundColor: notifEnabled ? "#EDE4D8" : "transparent",
            border: `1px solid ${notifEnabled ? "#D8CDC1" : "#E8DDD5"}`,
            color: notifEnabled ? "#514740" : "#B4A898",
          }}
        >
          {notifEnabled ? <Bell style={{ width: 14, height: 14 }} /> : <BellOff style={{ width: 14, height: 14 }} />}
        </button>
      )}
    </div>
  );
}
