import { Baby, Droplets } from "lucide-react";

interface ActionButtonProps {
  type: "bottle" | "nappy";
  onClick: () => void;
}

export default function ActionButton({ type, onClick }: ActionButtonProps) {
  const isBottle = type === "bottle";
  
  return (
    <button
      data-testid={`button-${type}`}
      onClick={onClick}
      className={`
        w-full py-6 px-8 rounded-2xl
        flex items-center justify-center gap-4
        text-xl font-semibold text-white
        transition-transform duration-100 active:scale-95
        shadow-lg
        ${isBottle 
          ? "bg-blue-500 hover:bg-blue-600 active:bg-blue-700" 
          : "bg-amber-500 hover:bg-amber-600 active:bg-amber-700"
        }
      `}
    >
      {isBottle ? (
        <Baby className="w-8 h-8" />
      ) : (
        <span className="text-3xl">💩</span>
      )}
      <span>{isBottle ? "Bottle" : "Nappy"}</span>
    </button>
  );
}
