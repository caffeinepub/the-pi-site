import SectionHeader from "./SectionHeader";

const milestones = [
  {
    year: "1988",
    event:
      "Physicist Larry Shaw organized the first Pi Day at San Francisco's Exploratorium.",
  },
  {
    year: "2009",
    event:
      "The US House of Representatives officially recognized March 14 as National Pi Day.",
  },
  {
    year: "2015",
    event: "Super Pi Day: 3/14/15 at 9:26:53 AM matched 10 digits of π.",
  },
  {
    year: "2019",
    event:
      "Emma Haruka Iwao broke the record by computing π to 31.4 trillion digits.",
  },
];

export default function PiDaySection() {
  return (
    <div>
      <SectionHeader
        tag="March 14"
        title="Pi Day (3.14)"
        subtitle="Every year on March 14th, math enthusiasts around the world celebrate Pi Day — eating pie, reciting digits, and exploring the wonders of π."
      />

      {/* Hero banner */}
      <div className="relative bg-sidebar rounded-2xl overflow-hidden p-8 mb-6 flex items-center justify-between shadow-card">
        <div className="z-10">
          <div className="text-white/40 text-sm font-semibold mb-1">
            March 14 · Annual Celebration
          </div>
          <div className="text-7xl md:text-8xl font-black text-primary leading-none tracking-tighter">
            3.14
          </div>
          <div className="text-white/60 mt-2 text-sm max-w-xs">
            The mathematical constant that unites circles, waves, and the
            cosmos.
          </div>
        </div>
        <div className="hidden md:block text-[180px] font-black text-white/5 leading-none select-none absolute right-8 top-1/2 -translate-y-1/2">
          π
        </div>
        <div className="hidden md:flex flex-col items-end gap-2 z-10">
          <div className="bg-primary/15 border border-primary/25 rounded-lg px-4 py-2 text-right">
            <div className="text-primary font-bold text-sm">Pi Day 2025</div>
            <div className="text-white/50 text-xs">March 14</div>
          </div>
          <div className="bg-white/8 border border-white/15 rounded-lg px-4 py-2 text-right">
            <div className="text-white/70 font-mono text-sm">100T+ digits</div>
            <div className="text-white/30 text-xs">computed to date</div>
          </div>
        </div>
      </div>

      {/* 3 cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {[
          {
            title: "🎉 Origin",
            text: "Larry Shaw, a physicist at the Exploratorium in San Francisco, organized the first Pi Day celebration in 1988. He chose March 14 because 3/14 matches the first three digits of π.",
          },
          {
            title: "🥧 Celebrations",
            text: "Pi Day is celebrated with pie-eating contests, math competitions, digit recitation challenges, and special exhibits. Schools across the globe use the day to inspire students in STEM.",
          },
          {
            title: "🎲 Fun Facts",
            text: "Albert Einstein was born on Pi Day (March 14, 1879). At 1:59 PM on Pi Day, you get 3.14159 — the first 6 digits. Some celebrate Pi Approximation Day on July 22 (22/7).",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="pi-watermark bg-card rounded-2xl p-5 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200"
          >
            <h3 className="font-bold text-foreground text-lg mb-2">
              {card.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {card.text}
            </p>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="bg-card rounded-2xl p-6 shadow-card">
        <h3 className="font-bold text-foreground text-lg mb-6">
          Pi Day Milestones
        </h3>
        <div className="space-y-5">
          {milestones.map((m, i) => (
            <div key={m.year} className="flex gap-4 items-start">
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center">
                  <span className="text-primary font-bold text-xs">
                    {m.year.slice(2)}
                  </span>
                </div>
                {i < milestones.length - 1 && (
                  <div className="w-0.5 h-8 bg-border mt-1" />
                )}
              </div>
              <div className="flex-1 pb-2">
                <div className="font-semibold text-foreground text-sm">
                  {m.year}
                </div>
                <div className="text-muted-foreground text-sm leading-relaxed">
                  {m.event}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
