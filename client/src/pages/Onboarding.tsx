import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const iconPath = "/icon-192.png";

interface OnboardingProps {
  onComplete: (name: string, familyCode: string) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const joinMutation = useMutation({
    mutationFn: async ({ code }: { code: string }) => {
      const res = await apiRequest("POST", "/api/families/join", { code: code.toUpperCase() });
      return res.json();
    },
    onSuccess: (_data, vars) => {
      onComplete(name.trim(), vars.code.toUpperCase());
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
              data-testid="input-family-code"
              type="text"
              value={code}
              onChange={e => setCode(e.target.value.toUpperCase())}
              placeholder="e.g. NOLA"
              autoComplete="off"
              className="w-full rounded-xl border border-border bg-card px-4 py-3 text-base font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition uppercase tracking-widest"
            />
            <p className="text-xs text-muted-foreground">
              Everyone in your family uses the same code. Make one up or use the one you've been given.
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
            {joinMutation.isPending ? "Joining..." : "Let's go"}
          </button>
        </form>

        <p className="text-center text-xs text-muted-foreground">
          Your name and code are saved on this device. No account needed.
        </p>
      </div>
    </div>
  );
}
