import { useState } from "react";
import { Baby, Check } from "lucide-react";

interface ActionButtonProps {
  type: "bottle" | "nappy";
  onClick: () => void;
}

function triggerHaptic() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(50);
  }
}

export default function ActionButton({ type, onClick }: ActionButtonProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const isBottle = type === "bottle";
  
  const handleClick = () => {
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
      className={`
        w-full py-6 px-8 rounded-2xl
        flex items-center justify-center gap-4
        text-xl font-semibold text-white
        shadow-lg relative overflow-hidden
        transition-all duration-150 ease-out
        ${isPressed ? "scale-95" : "scale-100"}
        ${isBottle 
          ? "bg-blue-500 hover:bg-blue-600 active:bg-blue-700" 
          : "bg-amber-500 hover:bg-amber-600 active:bg-amber-700"
        }
      `}
    >
      {showSuccess && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/20 animate-pulse">
          <Check className="w-10 h-10 text-white" />
        </div>
      )}
      {isBottle ? (
        <Baby className="w-8 h-8" />
      ) : (
        <span className="text-3xl">💩</span>
      )}
      <span>{isBottle ? "Bottle" : "Nappy"}</span>
    </button>
  );
}
