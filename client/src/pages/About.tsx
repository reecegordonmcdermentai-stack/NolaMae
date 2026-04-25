import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function About() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-[480px] mx-auto px-5 py-6">

        <div className="flex items-center justify-between mb-8">
          <button
            data-testid="button-back"
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 text-sm transition-colors"
            style={{ color: "#C7B08A" }}
          >
            <ArrowLeft style={{ width: 16, height: 16 }} />
            Back to tracker
          </button>
          <div
            style={{
              borderRadius: 12,
              overflow: "hidden",
              background: "#FDFAF6",
              boxShadow: "0 2px 8px rgba(58,49,44,0.10), 0 0 0 1px rgba(196,162,104,0.18)",
            }}
          >
            <img
              src="/logo.png"
              alt="Nola Moments"
              style={{ width: 36, height: 36, objectFit: "contain", display: "block" }}
            />
          </div>
        </div>

        <div className="space-y-8">

          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: "#C7B08A" }}>
              Nola Moments
            </p>
            <h1
              data-testid="text-about-title"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 34, color: "#3A312C", fontWeight: 400, lineHeight: 1.15 }}
            >
              The Story Behind the App
            </h1>
          </div>

          <div className="space-y-6 text-[15px] leading-[1.75]">

            <p className="font-semibold text-[17px] leading-snug" style={{ color: "#3A312C" }}>
              Most products are built by people who've never felt the problem.
            </p>

            <p style={{ color: "#514740" }}>
              I felt this one at 3am, sitting in a chair that hadn't moved in six hours, holding a baby who couldn't tell me whether she'd just been fed or whether she was hungry again. My brain was fog. I was running on zero sleep and even less certainty.
            </p>

            <p style={{ color: "#514740" }}>That's when I built this.</p>

            <div
              className="pl-5 py-1"
              style={{ borderLeft: "2px solid #C7B08A" }}
            >
              <p className="font-medium" style={{ color: "#3A312C" }}>
                Not because I had a grand vision. Because I needed it to exist right now, and nothing out there was simple enough.
              </p>
            </div>

            <p style={{ color: "#514740" }}>
              Every baby app I found wanted an account. A profile. A subscription. They wanted to track sleep cycles and growth percentiles and developmental milestones. All of that might be useful someday. But at 3am what you actually need is to answer one question:{" "}
              <span className="font-semibold" style={{ color: "#3A312C" }}>when did she last have a bottle?</span>
            </p>

            <p style={{ color: "#514740" }}>
              And you need your partner, two rooms over, to be looking at the same answer.
            </p>

            <p className="font-semibold text-[17px] leading-snug" style={{ color: "#3A312C" }}>
              The best ideas solve problems that feel embarrassingly simple.
            </p>

            <p style={{ color: "#514740" }}>
              This app does one thing: it gives a family a shared log. You pick a name. You pick a code. Everyone in your household types the same code. No sign-up. No email. No password. Thirty seconds from opening to logging your first feed.
            </p>

            <p style={{ color: "#514740" }}>
              I built it in TypeScript on a full stack — React on the front, Express and PostgreSQL on the back, Drizzle ORM for the database layer. Real-time shared state. Browser notifications for the 3-hour reminder. Deployed and live.
            </p>

            <p style={{ color: "#514740" }}>
              It's also proof of something I believe deeply:{" "}
              <span className="font-semibold" style={{ color: "#3A312C" }}>the constraint of necessity makes better products than the luxury of time.</span>{" "}
              I had maybe twenty minutes here, forty minutes there, while she slept. That constraint made me ruthless about what actually mattered.
            </p>

            <div
              className="rounded-2xl p-5 space-y-2"
              style={{ backgroundColor: "#EDE4D8", border: "1px solid #D8CDC1" }}
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: "#C7B08A" }}>The lesson</p>
              <p className="font-semibold leading-snug" style={{ color: "#3A312C" }}>
                The people closest to the pain build the best solutions. Not the people with the most resources. The ones who can't afford to get it wrong.
              </p>
            </div>

            <p style={{ color: "#514740" }}>
              I wasn't a founder when I built this. I was a parent who needed something that didn't exist. But that's where every meaningful product starts — not in a meeting room, not in a pitch deck — in a moment of genuine frustration that you decide to do something about.
            </p>

            <p style={{ color: "#514740" }}>
              Nola Mae is doing brilliantly, since you asked. She has no idea she inspired a software project. Hopefully one day she'll think it's cool.
            </p>

            <p className="font-bold text-[17px]" style={{ color: "#3A312C" }}>
              Build what you need. Share what you build. That's the whole thing.
            </p>

          </div>

          <div className="pt-6 space-y-3" style={{ borderTop: "1px solid #EDE4D8" }}>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: "#C7B08A" }}>Tech stack</p>
            <div className="flex flex-wrap gap-2">
              {["React", "TypeScript", "Express", "PostgreSQL", "Drizzle ORM", "TanStack Query", "Tailwind CSS", "Vite"].map(tech => (
                <span
                  key={tech}
                  className="text-[11px] px-3 py-1.5 rounded-full font-medium"
                  style={{ backgroundColor: "#EDE4D8", border: "1px solid #D8CDC1", color: "#514740" }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="h-4" />
        </div>
      </div>
    </div>
  );
}
