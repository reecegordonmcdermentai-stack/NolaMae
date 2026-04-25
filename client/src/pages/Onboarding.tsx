import { useState, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface OnboardingProps {
  onComplete: (name: string, familyCode: string) => void;
}

type Step = "form" | "collision-warning";

const inputBase: React.CSSProperties = {
  backgroundColor: "#F5F1EB",
  border: "1px solid #D8CDC1",
  color: "#3A312C",
  borderRadius: "0.875rem",
  padding: "14px 16px",
  fontSize: "15px",
  width: "100%",
  outline: "none",
  transition: "border-color 180ms ease, box-shadow 180ms ease",
};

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
    onError: () => setError("Something went wrong. Please try again."),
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
    setTimeout(() => codeInputRef.current?.focus(), 60);
  };

  const focusStyle = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "#C4A268";
    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(196,162,104,0.14)";
  };
  const blurStyle = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "#D8CDC1";
    e.currentTarget.style.boxShadow = "none";
  };

  if (step === "collision-warning") {
    return (
      <div className="min-h-screen flex items-center justify-center px-6"
        style={{ background: "linear-gradient(155deg, #F2EDE5 0%, #EAE4DA 55%, #EDEBE4 100%)" }}>
        <div className="w-full max-w-sm space-y-6 anim-fade-up">

          <div className="flex justify-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: "#F5EDD8", border: "1px solid #E0CC96" }}>
              <span style={{ fontSize: 26 }}>⚠️</span>
            </div>
          </div>

          <div className="text-center space-y-2">
            <h2 data-testid="text-collision-heading"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 28, color: "#3A312C", fontWeight: 400 }}>
              Code already in use
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "#8A7A72" }}>
              <span className="font-mono font-semibold" style={{ color: "#3A312C" }}>{code.toUpperCase()}</span> already has a family in it.
            </p>
          </div>

          <div className="rounded-2xl p-5 space-y-2.5"
            style={{ backgroundColor: "#F5EDD8", border: "1px solid #E0CC96" }}>
            <p className="text-sm font-semibold" style={{ color: "#7A5C2A" }}>Is this your family's tracker?</p>
            <p className="text-sm leading-relaxed" style={{ color: "#7A5C2A" }}>
              If so, tap "Yes, join" to carry on with your family.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "#7A5C2A" }}>
              Or pick a more unique code — add a number and symbol:
            </p>
            <p className="font-mono font-bold text-center rounded-xl px-3 py-2.5 text-sm tracking-widest"
              style={{ backgroundColor: "#EDD8A0", color: "#7A5C2A", border: "1px solid #D4B060" }}>
              {code.toUpperCase()}#2025
            </p>
          </div>

          <div className="space-y-2.5">
            <button data-testid="button-confirm-join" onClick={handleConfirmJoin}
              className="btn-shimmer w-full py-4 px-6 rounded-2xl font-semibold text-[15px] transition-all active:scale-95"
              style={{ backgroundColor: "#3A312C", color: "#F5F1EB", boxShadow: "0 2px 12px rgba(58,49,44,0.22)" }}>
              Yes, join {code.toUpperCase()}
            </button>
            <button data-testid="button-change-code" onClick={handleTryDifferentCode}
              className="w-full py-4 px-6 rounded-2xl font-semibold text-[15px] transition-all active:scale-95 flex items-center justify-center gap-2"
              style={{ backgroundColor: "#F5F1EB", border: "1px solid #D8CDC1", color: "#514740" }}>
              <ArrowLeft style={{ width: 16, height: 16 }} />
              Choose a different code
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6"
      style={{ background: "linear-gradient(155deg, #F2EDE5 0%, #EAE4DA 55%, #EDEBE4 100%)" }}>
      <div className="w-full max-w-sm">

        {/* Compact brand row */}
        <div className="flex items-center gap-3 mb-8 anim-fade-up">
          <div
            style={{
              borderRadius: 14,
              overflow: "hidden",
              flexShrink: 0,
              background: "#FDFAF6",
              boxShadow: "0 3px 12px rgba(58,49,44,0.11), 0 1px 4px rgba(58,49,44,0.07), 0 0 0 1px rgba(196,162,104,0.18)",
            }}
          >
            <img
              src="/logo.png"
              alt="Nola Moments"
              style={{ width: 44, height: 44, objectFit: "contain", display: "block" }}
            />
          </div>
          <div>
            <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 22, color: "#3A312C", fontWeight: 400, lineHeight: 1 }}>
              Nola Moments
            </h2>
            <p style={{ fontSize: 10, color: "#C4A268", letterSpacing: "0.14em", fontWeight: 700, textTransform: "uppercase", marginTop: 2 }}>
              Set up your family
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5 anim-fade-up" style={{ animationDelay: "0.08s" }}>
            <label className="block text-[11px] font-bold uppercase tracking-[0.10em]" style={{ color: "#9A8A82" }}>
              Your name
            </label>
            <input
              data-testid="input-name"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Mum, Dad, Grandma"
              autoComplete="off"
              style={inputBase}
              onFocus={focusStyle}
              onBlur={blurStyle}
            />
          </div>

          <div className="space-y-1.5 anim-fade-up" style={{ animationDelay: "0.16s" }}>
            <label className="block text-[11px] font-bold uppercase tracking-[0.10em]" style={{ color: "#9A8A82" }}>
              Family code
            </label>
            <input
              ref={codeInputRef}
              data-testid="input-family-code"
              type="text"
              value={code}
              onChange={e => setCode(e.target.value.toUpperCase())}
              placeholder="e.g. NOLA#2025"
              autoComplete="off"
              style={{ ...inputBase, fontFamily: "'IBM Plex Mono', 'Menlo', monospace", letterSpacing: "0.08em", fontWeight: 600 }}
              onFocus={focusStyle}
              onBlur={blurStyle}
            />
            <p className="text-[11px] leading-relaxed" style={{ color: "#B4A898" }}>
              Everyone in your family uses the same code. Add a number and symbol for uniqueness — e.g.{" "}
              <span className="font-mono font-semibold" style={{ color: "#8A7A72" }}>NOLA#2025</span>
            </p>
          </div>

          {error && (
            <p data-testid="text-error" className="text-sm font-medium" style={{ color: "#B56050" }}>
              {error}
            </p>
          )}

          <div className="anim-fade-up" style={{ animationDelay: "0.24s" }}>
            <button
              data-testid="button-join"
              type="submit"
              disabled={joinMutation.isPending}
              className="btn-shimmer w-full py-4 px-6 rounded-2xl font-semibold text-[15px] transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
              style={{ backgroundColor: "#3A312C", color: "#F5F1EB", boxShadow: "0 2px 14px rgba(58,49,44,0.24)" }}>
              {joinMutation.isPending ? "Checking…" : (
                <>Let's go <ArrowRight style={{ width: 15, height: 15 }} /></>
              )}
            </button>
          </div>
        </form>

        <p className="text-center text-[11px] mt-5 anim-fade-up" style={{ color: "#C4A268", animationDelay: "0.30s" }}>
          Saved on this device only · No account needed
        </p>
      </div>
    </div>
  );
}
