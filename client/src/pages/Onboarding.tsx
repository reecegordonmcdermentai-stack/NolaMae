import { useState, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft } from "lucide-react";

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

  const inputStyle = {
    backgroundColor: "#FBF8F4",
    border: "1px solid #D8CDC1",
    color: "#3A312C",
    borderRadius: "0.875rem",
    padding: "14px 16px",
    fontSize: "15px",
    width: "100%",
    outline: "none",
    transition: "border-color 150ms ease",
  };

  if (step === "collision-warning") {
    return (
      <div className="min-h-screen flex items-center justify-center px-6" style={{ backgroundColor: "#F7F3EE" }}>
        <div className="w-full max-w-sm space-y-6">

          <div className="flex justify-center">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: "#F3E7C8", border: "1px solid #E0CC96" }}
            >
              <span style={{ fontSize: 26 }}>⚠️</span>
            </div>
          </div>

          <div className="text-center space-y-2">
            <h2 data-testid="text-collision-heading" style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 26, color: "#3A312C", fontWeight: 400 }}>
              This code already exists
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "#8A7A72" }}>
              The code <span className="font-mono font-semibold" style={{ color: "#3A312C" }}>{code.toUpperCase()}</span> is already in use.
            </p>
          </div>

          <div className="rounded-2xl p-5 space-y-2.5" style={{ backgroundColor: "#F3E7C8", border: "1px solid #E0CC96" }}>
            <p className="text-sm font-semibold" style={{ color: "#7A5C2A" }}>Is this your family's tracker?</p>
            <p className="text-sm leading-relaxed" style={{ color: "#7A5C2A" }}>
              If you were already using <span className="font-mono font-semibold">{code.toUpperCase()}</span> as a family, tap "Yes, join" to carry on.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "#7A5C2A" }}>
              If you're setting up for the first time, choose a more unique code:
            </p>
            <p
              className="font-mono font-bold text-center rounded-xl px-3 py-2.5 tracking-widest text-sm"
              style={{ backgroundColor: "#EDD8A0", color: "#7A5C2A", border: "1px solid #D4B060" }}
            >
              {code.toUpperCase()}#2025
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              data-testid="button-confirm-join"
              onClick={handleConfirmJoin}
              className="w-full py-4 px-6 rounded-2xl font-semibold text-[15px] transition-all active:scale-95"
              style={{ backgroundColor: "#3A312C", color: "#FBF8F4", boxShadow: "0 2px 10px rgba(58,49,44,0.20)" }}
            >
              Yes, join {code.toUpperCase()}
            </button>
            <button
              data-testid="button-change-code"
              onClick={handleTryDifferentCode}
              className="w-full py-4 px-6 rounded-2xl font-semibold text-[15px] transition-all active:scale-95 flex items-center justify-center gap-2"
              style={{ backgroundColor: "#FBF8F4", border: "1px solid #D8CDC1", color: "#514740" }}
            >
              <ArrowLeft style={{ width: 16, height: 16 }} />
              Choose a different code
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6" style={{ backgroundColor: "#F7F3EE" }}>
      <div className="w-full max-w-sm">

        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <div
              className="w-20 h-20 rounded-[22px] overflow-hidden"
              style={{ boxShadow: "0 4px 20px rgba(58,49,44,0.16), 0 0 0 1px rgba(58,49,44,0.08)" }}
            >
              <img src={iconPath} alt="Nola Moments" className="w-full h-full object-cover" />
            </div>
          </div>

          <h1
            data-testid="text-app-title"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 38, color: "#3A312C", fontWeight: 400, lineHeight: 1.1, marginBottom: 6 }}
          >
            Nola Moments
          </h1>
          <p className="text-sm font-medium" style={{ color: "#C7B08A" }}>
            ✦ Shared family care tracker
          </p>
          <p className="text-[13px] mt-3 leading-relaxed" style={{ color: "#8A7A72" }}>
            Log feeds and nappy changes — visible to everyone with your family code. No account needed.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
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
              style={inputStyle}
              onFocus={e => (e.currentTarget.style.borderColor = "#C7B08A")}
              onBlur={e => (e.currentTarget.style.borderColor = "#D8CDC1")}
            />
          </div>

          <div className="space-y-1.5">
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
              style={{ ...inputStyle, fontFamily: "'IBM Plex Mono', 'Menlo', monospace", letterSpacing: "0.08em", fontWeight: 600 }}
              onFocus={e => (e.currentTarget.style.borderColor = "#C7B08A")}
              onBlur={e => (e.currentTarget.style.borderColor = "#D8CDC1")}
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

          <button
            data-testid="button-join"
            type="submit"
            disabled={joinMutation.isPending}
            className="w-full py-4 px-6 rounded-2xl font-semibold text-[15px] transition-all active:scale-95 disabled:opacity-50 mt-2"
            style={{ backgroundColor: "#3A312C", color: "#FBF8F4", boxShadow: "0 2px 12px rgba(58,49,44,0.22)" }}
          >
            {joinMutation.isPending ? "Checking…" : "Let's go"}
          </button>
        </form>

        <p className="text-center text-[11px] mt-6" style={{ color: "#C7B08A" }}>
          Your name and code are saved on this device only.
        </p>
      </div>
    </div>
  );
}
