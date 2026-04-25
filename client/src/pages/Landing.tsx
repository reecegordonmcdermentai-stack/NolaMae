import { useState } from "react";

interface LandingProps {
  onBegin: () => void;
}

const features = [
  {
    iconBg: "#E6EDE4",
    iconBorder: "#C8DAC4",
    delay: "0.30s",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: 18, height: 18, color: "#5E8A5A" }} stroke="currentColor" strokeWidth={1.7}>
        <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9" strokeLinecap="round" />
        <path d="M18 3c1.5 1.5 2.5 3.5 2.5 5.5" strokeLinecap="round" />
        <path d="M8 12l3 3 5-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Shared in real time",
    sub: "Your whole family sees the same log instantly",
  },
  {
    iconBg: "#FAF0E6",
    iconBorder: "#E8CBA8",
    delay: "0.42s",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: 18, height: 18, color: "#A06830" }} stroke="currentColor" strokeWidth={1.7}>
        <path d="M8 3h8M9 3v2a2 2 0 0 0-.5 1.3L8 10v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-9l-.5-3.7A2 2 0 0 0 15 5V3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 14h8" strokeLinecap="round" />
      </svg>
    ),
    title: "Log feeds and nappies in a tap",
    sub: "No typing. No faff. One touch and it's recorded",
  },
  {
    iconBg: "#EEE8F5",
    iconBorder: "#D4C8EC",
    delay: "0.54s",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: 18, height: 18, color: "#6A4A92" }} stroke="currentColor" strokeWidth={1.7}>
        <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Add any care note",
    sub: "Medicine, bath time, weigh-in — all in one place",
  },
];

export default function Landing({ onBegin }: LandingProps) {
  const [leaving, setLeaving] = useState(false);

  const handleBegin = () => {
    setLeaving(true);
    setTimeout(onBegin, 380);
  };

  return (
    <div
      className="h-[100dvh] flex flex-col items-center justify-center px-6 py-5 overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #F2EDE5 0%, #EAE4DA 55%, #EDEBE4 100%)",
        opacity: leaving ? 0 : 1,
        transition: "opacity 0.38s cubic-bezier(.4,0,.2,1)",
      }}
    >
      <div className="w-full max-w-[360px] mx-auto flex flex-col items-center gap-4">

        {/* ── Logo card — soft rounded card with warm shadow, no bg crop needed ── */}
        <div
          className="animate-breathe anim-fade-up"
          style={{ willChange: "transform", animationDelay: "0s" }}
        >
          <div
            style={{
              borderRadius: 28,
              overflow: "hidden",
              boxShadow: "0 6px 28px rgba(58,49,44,0.12), 0 2px 8px rgba(58,49,44,0.07), 0 0 0 1px rgba(196,162,104,0.18)",
              background: "#FDFAF6",
            }}
          >
            <img
              src="/logo.png"
              alt="Nola Moments"
              style={{
                width: 155,
                height: 155,
                objectFit: "contain",
                display: "block",
                userSelect: "none",
              }}
              draggable={false}
            />
          </div>
        </div>

        {/* ── Features ── */}
        <div className="w-full space-y-2.5">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-3.5 px-4 py-3 rounded-2xl anim-fade-up"
              style={{
                backgroundColor: "rgba(255,255,255,0.48)",
                border: "1px solid rgba(200,185,165,0.30)",
                backdropFilter: "blur(8px)",
                animationDelay: f.delay,
                boxShadow: "0 1px 4px rgba(58,49,44,0.06)",
              }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: f.iconBg, border: `1px solid ${f.iconBorder}` }}
              >
                {f.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[14px] text-[#3A312C] leading-tight">{f.title}</p>
                <p className="text-[11px] mt-0.5 leading-relaxed" style={{ color: "#8A7A72" }}>{f.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── CTA ── */}
        <div
          className="w-full space-y-3 anim-fade-up"
          style={{ animationDelay: "0.45s" }}
        >
          <button
            data-testid="button-begin"
            onClick={handleBegin}
            className="btn-shimmer w-full py-4 px-6 rounded-2xl font-semibold text-[15px] transition-all duration-200 active:scale-95"
            style={{
              backgroundColor: "#3A312C",
              color: "#F5F1EB",
              boxShadow: "0 4px 20px rgba(58,49,44,0.28), 0 1px 4px rgba(58,49,44,0.15)",
              letterSpacing: "0.01em",
            }}
          >
            Begin &rarr;
          </button>

          <div className="flex items-center justify-center gap-3">
            {["No account", "Private", "Free"].map((tag, i) => (
              <span key={i} className="flex items-center gap-1.5 text-[11px]" style={{ color: "#B4A898" }}>
                {i > 0 && <span style={{ color: "#D8CDC1" }}>·</span>}
                {tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
