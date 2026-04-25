import { useState } from "react";
import { Check } from "lucide-react";

interface ActionButtonProps {
  type: "bottle" | "nappy";
  onClick: () => void;
  disabled?: boolean;
}

function triggerHaptic() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(50);
  }
}

export default function ActionButton({ type, onClick, disabled }: ActionButtonProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const isBottle = type === "bottle";

  const handleClick = () => {
    if (disabled) return;
    triggerHaptic();
    onClick();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 800);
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
      className={`
        w-full py-5 px-6 rounded-2xl
        flex items-center gap-4
        text-lg font-semibold
        shadow-sm relative overflow-hidden
        transition-all duration-150 ease-out border
        disabled:opacity-50
        ${isPressed ? "scale-95" : "scale-100"}
        ${isBottle
          ? "bg-blue-50 hover:bg-blue-100 active:bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:hover:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/50"
          : "bg-amber-50 hover:bg-amber-100 active:bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:hover:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/50"
        }
      `}
    >
      {showSuccess && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/40 dark:bg-white/10">
          <Check className="w-8 h-8 text-current" />
        </div>
      )}
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${isBottle ? "bg-blue-100 dark:bg-blue-900/50" : "bg-amber-100 dark:bg-amber-900/50"}`}>
        {isBottle ? (
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.8}>
            <path d="M8 3h8M9 3v2a2 2 0 0 0-.5 1.3L8 10v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-9l-.5-3.7A2 2 0 0 0 15 5V3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 14h8" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.8}>
            <path d="M3 9c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeLinecap="round" />
            <path d="M12 12v3M10.5 13.5h3" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <div className="flex flex-col items-start">
        <span>{isBottle ? "Bottle" : "Nappy"}</span>
        <span className="text-xs font-normal opacity-60">Tap to log</span>
      </div>
    </button>
  );
}
