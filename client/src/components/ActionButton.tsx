import { useState } from "react";
import { Check } from "lucide-react";

interface ActionButtonProps {
  type: "bottle" | "nappy";
  onClick: () => void;
  disabled?: boolean;
}

function triggerHaptic() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(40);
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
    setTimeout(() => setShowSuccess(false), 700);
  };

  const gradient = isBottle
    ? "from-sky-400 via-blue-500 to-indigo-600"
    : "from-amber-400 via-orange-500 to-rose-500";

  const glowClass = isBottle ? "btn-glow-blue" : "btn-glow-amber";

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
        w-full py-5 px-5 rounded-2xl
        flex items-center gap-4
        text-white font-bold text-lg
        relative overflow-hidden
        transition-all duration-150 ease-out
        disabled:opacity-40 disabled:cursor-not-allowed
        bg-gradient-to-br ${gradient} ${glowClass}
        ${isPressed ? "scale-[0.97] brightness-90" : "scale-100 hover:brightness-110"}
      `}
    >
      {showSuccess && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/25 backdrop-blur-sm z-10">
          <div className="flex flex-col items-center gap-1">
            <Check className="w-9 h-9 text-white drop-shadow" strokeWidth={3} />
          </div>
        </div>
      )}

      <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 border border-white/20">
        {isBottle ? (
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white" stroke="currentColor" strokeWidth={2}>
            <path d="M8 3h8M9 3v2a2 2 0 0 0-.5 1.3L8 10v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-9l-.5-3.7A2 2 0 0 0 15 5V3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 14h8" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white" stroke="currentColor" strokeWidth={2}>
            <path d="M3 9c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeLinecap="round" />
            <path d="M12 12v3M10.5 13.5h3" strokeLinecap="round" />
          </svg>
        )}
      </div>

      <div className="flex flex-col items-start flex-1">
        <span className="text-lg font-bold leading-tight">{isBottle ? "Bottle" : "Nappy"}</span>
        <span className="text-xs font-medium text-white/70">Tap to log now</span>
      </div>

      <div className="text-white/40 text-2xl font-light select-none">+</div>
    </button>
  );
}
