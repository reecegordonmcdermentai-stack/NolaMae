import { useState, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { AlertTriangle, ArrowLeft } from "lucide-react";

const iconPath = "/icon-192.png";

interface OnboardingProps {
  onComplete: (name: string, familyCode: string) => void;
}

type Step = "form" | "collision-warning";

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [step, setStep] = useState<Step>("form");
  const codeInputRef = useRef<HTMLInputElement>(null);

  const joinMutation = useMutation({
    mutationFn: async ({ code }: { code: string }) => {
      const res = await apiRequest("POST", "/api/families/join", { code: code.toUpperCase() });
      return res.json() as Promise<{ family: { code: string }; isNew: boolean }>;
    },
    onSuccess: (data, vars) => {
      if (data.isNew) {
        onComplete(name.trim(), vars.code.toUpperCase());
      } else {
        setStep("collision-warning");
      }
    },
    onError: () => {
      setError("Something went wrong. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!code.trim() || code.trim().length < 2) {
      setError("Please enter a valid family code.");
      return;
    }
    joinMutation.mutate({ code: code.trim() });
  };

  const handleConfirmJoin = () => {
    onComplete(name.trim(), code.trim().toUpperCase());
  };

  const handleTryDifferentCode = () => {
    setCode("");
    setStep("form");
    setTimeout(() => codeInputRef.current?.focus(), 50);
  };

  if (step === "collision-warning") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-5">
        <div className="w-full max-w-sm space-y-6">

          <div className="flex justify-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 flex items-center justify-center">
              <AlertTriangle className="w-7 h-7 text-amber-600 dark:text-amber-400" />
            </div>
          </div>

          <div className="text-center space-y-2">
            <h2 data-testid="text-collision-heading" className="text-xl font-bold text-foreground">
              This code already exists
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              The code <span className="font-mono font-bold text-foreground">{code.toUpperCase()}</span> is already in use by another family.
            </p>
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 space-y-2">
            <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
              Is this your family's tracker?
            </p>
            <p className="text-sm text-amber-700 dark:text-amber-400 leading-relaxed">
              If you were already using <span className="font-mono font-semibold">{code.toUpperCase()}</span> as a family, tap "Yes, join" below and carry on.
            </p>
            <p className="text-sm text-amber-700 dark:text-amber-400 leading-relaxed">
              If you're setting this up for the first time, pick a more unique code. Add a number and a symbol to avoid collisions — for example:
            </p>
            <p className="text-sm font-mono font-bold text-amber-900 dark:text-amber-200 bg-amber-100 dark:bg-amber-900/40 rounded-lg px-3 py-2 text-center tracking-wider">
              {code.toUpperCase()}#2025
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              data-testid="button-confirm-join"
              onClick={handleConfirmJoin}
              className="w-full py-3.5 px-6 rounded-xl bg-primary text-primary-foreground font-semibold text-base transition-all active:scale-95 shadow-sm"
            >
              Yes, join {code.toUpperCase()}
            </button>
            <button
              data-testid="button-change-code"
              onClick={handleTryDifferentCode}
              className="w-full py-3.5 px-6 rounded-xl border border-border bg-card text-foreground font-semibold text-base transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Choose a different code
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-5">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center space-y-3">
          <div className="flex justify-center mb-2">
            <div className="w-20 h-20 rounded-3xl overflow-hidden shadow-lg border border-border/50">
              <img src={iconPath} alt="Baby Track icon" className="w-full h-full object-cover" />
            </div>
          </div>
          <div>
            <h1 data-testid="text-app-title" className="text-3xl font-bold text-foreground tracking-tight">
              Baby Track
            </h1>
            <p className="text-sm font-medium text-primary mt-0.5">Nola Mae Edition</p>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            A simple shared tracker for feeds and nappy changes — visible to everyone who's helping out.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="name" className="block text-sm font-medium text-foreground">
              Your name
            </label>
            <input
              id="name"
              data-testid="input-name"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Mum, Dad, Grandma"
              autoComplete="off"
              className="w-full rounded-xl border border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="code" className="block text-sm font-medium text-foreground">
              Family code
            </label>
            <input
              id="code"
              ref={codeInputRef}
              data-testid="input-family-code"
              type="text"
              value={code}
              onChange={e => setCode(e.target.value.toUpperCase())}
              placeholder="e.g. NOLA#2025"
              autoComplete="off"
              className="w-full rounded-xl border border-border bg-card px-4 py-3 text-base font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition uppercase tracking-widest"
            />
            <p className="text-xs text-muted-foreground">
              Everyone in your family uses the same code. For uniqueness, include a number and a symbol — e.g. <span className="font-mono font-medium text-foreground/70">NOLA#2025</span>
            </p>
          </div>

          {error && (
            <p data-testid="text-error" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <button
            data-testid="button-join"
            type="submit"
            disabled={joinMutation.isPending}
            className="w-full py-3.5 px-6 rounded-xl bg-primary text-primary-foreground font-semibold text-base transition-all active:scale-95 disabled:opacity-60 shadow-sm"
          >
            {joinMutation.isPending ? "Checking..." : "Let's go"}
          </button>
        </form>

        <p className="text-center text-xs text-muted-foreground">
          Your name and code are saved on this device. No account needed.
        </p>
      </div>
    </div>
  );
}
