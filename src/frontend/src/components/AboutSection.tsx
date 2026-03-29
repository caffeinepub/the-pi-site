import SectionHeader from "./SectionHeader";

function PiCard({
  title,
  children,
  className = "",
}: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`pi-watermark bg-card rounded-2xl p-5 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 ${className}`}
    >
      <h3 className="font-bold text-foreground text-lg mb-2">{title}</h3>
      {children}
    </div>
  );
}

export default function AboutSection() {
  return (
    <div>
      <SectionHeader
        tag="Mathematics"
        title="What is π?"
        subtitle="Pi (π) is one of the most celebrated constants in mathematics — the ratio of a circle's circumference to its diameter, approximately equal to 3.14159."
      />

      {/* Intro + circle diagram */}
      <div className="flex flex-col lg:flex-row gap-6 mb-6">
        <div className="flex-1 bg-card rounded-2xl p-6 shadow-card">
          <p className="text-muted-foreground leading-relaxed">
            Pi (π) is an irrational number, meaning it cannot be expressed as a
            simple fraction and its decimal representation goes on forever
            without repeating. It appears not just in geometry, but throughout
            mathematics, physics, engineering, and even statistics.
          </p>
          <p className="text-muted-foreground leading-relaxed mt-3">
            From calculating the area of a circle to Fourier transforms and
            quantum mechanics, π is everywhere in the fabric of our universe.
          </p>
          <div className="mt-4 p-3 bg-primary/5 border border-primary/15 rounded-xl font-mono text-sm text-foreground">
            π ≈ 3.14159265358979323846264338327950288...
          </div>
        </div>

        {/* Circle SVG diagram */}
        <div className="flex-shrink-0 bg-card rounded-2xl p-6 shadow-card flex flex-col items-center justify-center">
          <svg
            role="img"
            aria-label="Circle diagram showing radius, diameter, and circumference formula C=2πr"
            width="180"
            height="180"
            viewBox="0 0 180 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="90"
              cy="90"
              r="70"
              stroke="oklch(0.68 0.18 50)"
              strokeWidth="2.5"
              fill="oklch(0.68 0.18 50 / 0.06)"
              strokeDasharray="6 3"
            />
            <line
              x1="20"
              y1="90"
              x2="160"
              y2="90"
              stroke="oklch(0.52 0.015 260)"
              strokeWidth="1.5"
              strokeDasharray="4 2"
            />
            <line
              x1="90"
              y1="90"
              x2="90"
              y2="20"
              stroke="oklch(0.68 0.18 50)"
              strokeWidth="2"
            />
            <circle cx="90" cy="90" r="4" fill="oklch(0.68 0.18 50)" />
            <text
              x="92"
              y="57"
              fill="oklch(0.68 0.18 50)"
              fontSize="12"
              fontWeight="600"
              fontFamily="monospace"
            >
              r
            </text>
            <text
              x="82"
              y="120"
              fill="oklch(0.52 0.015 260)"
              fontSize="11"
              fontFamily="monospace"
            >
              d = 2r
            </text>
            <text
              x="30"
              y="80"
              fill="oklch(0.52 0.015 260)"
              fontSize="10"
              fontFamily="monospace"
            >
              C = 2πr
            </text>
          </svg>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Circle: circumference to diameter ratio = π
          </p>
        </div>
      </div>

      {/* 3 cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <PiCard title="📐 Definition">
          <p className="text-muted-foreground text-sm leading-relaxed">
            π is the ratio of any circle's circumference to its diameter. It
            equals approximately 3.14159 and is an irrational, transcendental
            number.
          </p>
        </PiCard>
        <PiCard title="📜 History">
          <p className="text-muted-foreground text-sm leading-relaxed">
            Ancient Egyptians and Babylonians estimated π as early as 1900 BCE.
            Archimedes calculated it using polygons around 250 BCE, and it was
            named π by William Jones in 1706.
          </p>
        </PiCard>
        <PiCard title="✨ Facts">
          <p className="text-muted-foreground text-sm leading-relaxed">
            π has been calculated to over 100 trillion digits. It appears in
            Euler's identity, probability, signal processing, and even the shape
            of rivers.
          </p>
        </PiCard>
      </div>

      {/* Two columns: uses + facts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-card rounded-2xl p-5 shadow-card">
          <h3 className="font-bold text-foreground mb-3">Common Uses of π</h3>
          <ul className="space-y-2">
            {[
              "Calculating circle area: A = πr²",
              "Engineering and construction",
              "Wave and oscillation equations",
              "Signal processing (Fourier transforms)",
              "Statistics (normal distribution)",
              "Quantum mechanics and relativity",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="text-primary mt-0.5 font-bold">·</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-card rounded-2xl p-5 shadow-card">
          <h3 className="font-bold text-foreground mb-3">Interesting Facts</h3>
          <ul className="space-y-2">
            {[
              "π is irrational — it cannot be written as a fraction",
              "π is transcendental — not a root of any polynomial",
              "The first 6 digits: 3.14159",
              "Digits 762–767 contain '999999' (the Feynman point)",
              'March 14 (3/14) is celebrated as "Pi Day"',
              "In 2022, π was computed to 100 trillion digits",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="text-primary mt-0.5 font-bold">·</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
