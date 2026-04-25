import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function About() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(124,58,237,0.15) 0%, transparent 70%)" }} />

      <div className="relative z-10 max-w-[480px] mx-auto px-5 py-6">
        <button
          data-testid="button-back"
          onClick={() => setLocation("/")}
          className="flex items-center gap-2 text-sm text-white/40 hover:text-white/80 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to tracker
        </button>

        <div className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-violet-500/15 border border-violet-400/20 flex items-center justify-center text-lg">
                🍼
              </div>
              <div>
                <p className="text-xs font-bold text-violet-400 uppercase tracking-widest">Baby Track</p>
                <h1 data-testid="text-about-title" className="text-2xl font-black text-white tracking-tight leading-tight">
                  The Story Behind the App
                </h1>
              </div>
            </div>
          </div>

          <div className="space-y-6 text-[15px] leading-relaxed">

            <p className="text-lg font-bold text-white leading-snug">
              Most products are built by people who've never felt the problem.
            </p>

            <p className="text-white/55">
              I felt this one at 3am, sitting in a chair that hadn't moved in six hours, holding a baby who couldn't tell me whether she'd just been fed or whether she was hungry again. My brain was fog. I was running on zero sleep and even less certainty.
            </p>

            <p className="text-white/55">
              That's when I built this.
            </p>

            <div className="border-l-2 border-violet-500/50 pl-4 py-1">
              <p className="font-semibold text-white/80">
                Not because I had a grand vision. Because I needed it to exist right now, and nothing out there was simple enough.
              </p>
            </div>

            <p className="text-white/55">
              Every baby app I found wanted an account. A profile. A subscription. They wanted to track sleep cycles and growth percentiles and developmental milestones. All of that might be useful someday. But at 3am what you actually need is to answer one question:{" "}
              <span className="text-white font-semibold">when did she last have a bottle?</span>
            </p>

            <p className="text-white/55">
              And you need your partner, two rooms over, to be looking at the same answer.
            </p>

            <p className="text-lg font-bold text-white leading-snug">
              The best ideas solve problems that feel embarrassingly simple.
            </p>

            <p className="text-white/55">
              This app does one thing: it gives a family a shared log. You pick a name. You pick a code. Everyone in your household types the same code. No sign-up. No email. No password. Thirty seconds from opening to logging your first feed.
            </p>

            <p className="text-white/55">
              I built it in TypeScript on a full stack — React on the front, Express and PostgreSQL on the back, Drizzle ORM for the database layer. Real-time shared state. Browser notifications for the 3-hour reminder. Deployed and live.
            </p>

            <p className="text-white/55">
              It's also proof of something I believe deeply:{" "}
              <span className="text-white font-semibold">the constraint of necessity makes better products than the luxury of time.</span>{" "}
              I had maybe twenty minutes here, forty minutes there, while she slept. That constraint made me ruthless about what actually mattered.
            </p>

            <div className="rounded-2xl border border-violet-500/20 bg-violet-500/8 p-5 space-y-3">
              <p className="text-xs font-bold text-violet-400 uppercase tracking-widest">The lesson</p>
              <p className="font-semibold text-white leading-snug">
                The people closest to the pain build the best solutions. Not the people with the most resources. The ones who can't afford to get it wrong.
              </p>
            </div>

            <p className="text-white/55">
              I wasn't a founder when I built this. I was a parent who needed something that didn't exist. But that's where every meaningful product starts — not in a meeting room, not in a pitch deck — in a moment of genuine frustration that you decide to do something about.
            </p>

            <p className="text-white/55">
              Nola Mae is doing brilliantly, since you asked. She has no idea she inspired a software project. Hopefully one day she'll think it's cool.
            </p>

            <p className="text-lg font-black text-white">
              Build what you need. Share what you build. That's the whole thing.
            </p>

          </div>

          <div className="border-t border-white/8 pt-6 space-y-3">
            <p className="text-xs font-bold text-white/25 uppercase tracking-widest">Tech stack</p>
            <div className="flex flex-wrap gap-2">
              {["React", "TypeScript", "Express", "PostgreSQL", "Drizzle ORM", "TanStack Query", "Tailwind CSS", "Vite"].map(tech => (
                <span key={tech} className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-white/40 border border-white/8 font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="h-6" />
        </div>
      </div>
    </div>
  );
}
