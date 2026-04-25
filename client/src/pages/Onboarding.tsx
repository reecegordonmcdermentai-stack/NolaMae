import { useState, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { AlertTriangle, ArrowLeft, Sparkles } from "lucide-react";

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
    if (!name.trim()) { setError("Please enter your name."); return; }
    if (!code.trim() || code.trim().length < 2) { setError("Please enter a valid family code."); return; }
    joinMutation.mutate({ code: code.trim() });
  };

  const handleConfirmJoin = () => onComplete(name.trim(), code.trim().toUpperCase());

  const handleTryDifferentCode = () => {
    setCode("");
    setStep("form");
    setTimeout(() => codeInputRef.current?.focus(), 50);
  };

  if (step === "collision-warning") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-5 relative overflow-hidden">
        <div className="fixed inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(245,158,11,0.15) 0%, transparent 70%)" }} />
        <div className="relative z-10 w-full max-w-sm space-y-6">

          <div className="flex justify-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center">
              <AlertTriangle className="w-7 h-7 text-amber-400" />
            </div>
          </div>

          <div className="text-center space-y-2">
            <h2 data-testid="text-collision-heading" className="text-xl font-black text-white">
              This code already exists
            </h2>
            <p className="text-white/50 text-sm leading-relaxed">
              The code <span className="font-mono font-bold text-amber-400">{code.toUpperCase()}</span> is already in use.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/8 p-4 space-y-2">
            <p className="text-sm font-bold text-amber-300">Is this your family's tracker?</p>
            <p className="text-sm text-white/50 leading-relaxed">
              If you were already using <span className="font-mono font-semibold text-amber-300">{code.toUpperCase()}</span> as a family, tap "Yes, join" below to carry on.
            </p>
            <p className="text-sm text-white/50 leading-relaxed">
              If you're setting this up fresh, pick a more unique code — add a number and symbol:
            </p>
            <p className="text-sm font-mono font-black text-amber-300 bg-amber-500/10 rounded-xl px-3 py-2 text-center tracking-widest border border-amber-500/20">
              {code.toUpperCase()}#2025
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              data-testid="button-confirm-join"
              onClick={handleConfirmJoin}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 text-white font-bold text-base transition-all active:scale-95"
              style={{ boxShadow: "0 4px 20px rgba(124,58,237,0.4), 0 2px 8px rgba(0,0,0,0.3)" }}
            >
              Yes, join {code.toUpperCase()}
            </button>
            <button
              data-testid="button-change-code"
              onClick={handleTryDifferentCode}
              className="w-full py-4 px-6 rounded-2xl border border-white/10 bg-white/5 text-white/70 font-semibold text-base transition-all active:scale-95 flex items-center justify-center gap-2 hover:bg-white/10"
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
    <div className="min-h-screen bg-background flex items-center justify-center px-5 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(124,58,237,0.22) 0%, transparent 70%)" }} />

      <div className="relative z-10 w-full max-w-sm space-y-8">
        <div className="text-center space-y-3">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="absolute -inset-1 rounded-[28px] opacity-60 blur-lg"
                style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)" }} />
              <div className="relative w-24 h-24 rounded-3xl overflow-hidden border border-white/15"
                style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08)" }}>
                <img src={iconPath} alt="Baby Track icon" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div>
            <h1 data-testid="text-app-title" className="text-4xl font-black text-white tracking-tight">
              Baby Track
            </h1>
            <p className="text-sm font-bold text-violet-400 mt-0.5 flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Nola Mae Edition
            </p>
          </div>
          <p className="text-white/45 text-sm leading-relaxed">
            A shared family tracker for feeds and nappy changes — visible to everyone in real time.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="name" className="block text-xs font-bold text-white/50 uppercase tracking-wider">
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
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-base text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-violet-500/40 transition"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="code" className="block text-xs font-bold text-white/50 uppercase tracking-wider">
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
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-base font-mono font-bold text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-violet-500/40 transition uppercase tracking-widest"
            />
            <p className="text-xs text-white/30">
              Everyone in your family uses the same code. Include a number and symbol for uniqueness — e.g.{" "}
              <span className="font-mono font-semibold text-white/50">NOLA#2025</span>
            </p>
          </div>

          {error && (
            <p data-testid="text-error" className="text-sm text-rose-400 font-medium">
              {error}
            </p>
          )}

          <button
            data-testid="button-join"
            type="submit"
            disabled={joinMutation.isPending}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-700 text-white font-black text-lg transition-all active:scale-95 disabled:opacity-50 mt-2"
            style={{ boxShadow: "0 4px 24px rgba(124,58,237,0.45), 0 2px 8px rgba(0,0,0,0.4)" }}
          >
            {joinMutation.isPending ? "Checking…" : "Let's go →"}
          </button>
        </form>

        <p className="text-center text-xs text-white/20">
          Your name and code are saved on this device only. No account needed.
        </p>
      </div>
    </div>
  );
}
