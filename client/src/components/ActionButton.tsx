import { useState } from "react";
import { Check, Plus } from "lucide-react";

interface ActionButtonProps {
  type: "bottle" | "nappy";
  sublabel?: string;
  onClick: () => void;
  disabled?: boolean;
}

function triggerHaptic() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(30);
  }
}

export default function ActionButton({ type, sublabel, onClick, disabled }: ActionButtonProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const isBottle = type === "bottle";

  const handleClick = () => {
    if (disabled) return;
    triggerHaptic();
    onClick();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 650);
  };

  const cfg = isBottle
    ? {
        bg: "#EEF4FA",
        border: "#C5DCF0",
        iconBg: "#DCE8F3",
        iconBorder: "#B8D0E8",
        iconColor: "#2B5F82",
        plusBg: "#DCE8F3",
        plusBorder: "#B8D0E8",
        plusColor: "#2B5F82",
        label: "Log bottle",
        defaultSub: "Tap to log a feed",
      }
    : {
        bg: "#FAF1E8",
        border: "#E5C5A0",
        iconBg: "#EBC9AD",
        iconBorder: "#D4B090",
        iconColor: "#7A4A26",
        plusBg: "#EBC9AD",
        plusBorder: "#D4B090",
        plusColor: "#7A4A26",
        label: "Log nappy change",
        defaultSub: "Tap to log a change",
      };

  return (
    <button
      data-testid={`button-${type}`}
      onClick={handleClick}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      onTouchStart={() => setIsPressed(true)}
      onTouchEnd={() => setIsPressed(false)}
      disabled={disabled}
      className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl relative overflow-hidden transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
      style={{
        backgroundColor: cfg.bg,
        border: `1px solid ${cfg.border}`,
        transform: isPressed ? "scale(0.975)" : "scale(1)",
        boxShadow: "0 1px 4px rgba(58,49,44,0.07), 0 0 0 0 transparent",
      }}
    >
      {showSuccess && (
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl z-10"
          style={{ backgroundColor: isBottle ? "rgba(220,232,243,0.7)" : "rgba(235,201,173,0.7)" }}
        >
          <Check
            className="w-6 h-6"
            strokeWidth={2.5}
            style={{ color: cfg.iconColor }}
          />
        </div>
      )}

      <div
        className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: cfg.iconBg, border: `1px solid ${cfg.iconBorder}` }}
      >
        {isBottle ? (
          <svg viewBox="0 0 24 24" fill="none" style={{ width: 20, height: 20, color: cfg.iconColor }} stroke="currentColor" strokeWidth={1.8}>
            <path d="M8 3h8M9 3v2a2 2 0 0 0-.5 1.3L8 10v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-9l-.5-3.7A2 2 0 0 0 15 5V3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 14h8" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" style={{ width: 20, height: 20, color: cfg.iconColor }} stroke="currentColor" strokeWidth={1.8}>
            <path d="M3 9c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeLinecap="round" />
            <path d="M12 12v3M10.5 13.5h3" strokeLinecap="round" />
          </svg>
        )}
      </div>

      <div className="flex-1 text-left min-w-0">
        <p className="font-semibold text-[15px] text-[#3A312C] leading-tight">{cfg.label}</p>
        <p className="text-xs mt-0.5 truncate" style={{ color: "#8A7A72" }}>
          {sublabel || cfg.defaultSub}
        </p>
      </div>

      <div
        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: cfg.plusBg, border: `1px solid ${cfg.plusBorder}` }}
      >
        <Plus style={{ width: 14, height: 14, color: cfg.plusColor }} strokeWidth={2.5} />
      </div>
    </button>
  );
}
