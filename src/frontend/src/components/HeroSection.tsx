const CHIP_CELLS = ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9"];

export default function HeroSection() {
  return (
    <div className="relative rounded-2xl overflow-hidden bg-sidebar px-8 py-12 md:py-16 flex flex-col md:flex-row items-center gap-8 shadow-card">
      {/* Left: text */}
      <div className="flex-1 z-10">
        <div className="inline-flex items-center gap-2 bg-primary/15 border border-primary/25 rounded-full px-3 py-1 text-primary text-xs font-semibold mb-4">
          <span>π</span>
          <span>Mathematical · Hardware · Culinary</span>
        </div>
        <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold text-white leading-tight mb-4">
          Celebrate
          <br />
          <span className="text-primary">Everything</span> π
        </h1>
        <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-md mb-8">
          Dive into the infinite wonder of mathematical π, the revolutionary
          Raspberry Pi computers, and the delicious world of pie culture.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#about"
            data-ocid="hero.primary_button"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:shadow-orange hover:-translate-y-0.5"
          >
            Explore π
          </a>
          <a
            href="#explorer"
            data-ocid="hero.secondary_button"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-6 py-3 rounded-full border border-white/20 transition-all duration-200"
          >
            Search π digits
          </a>
        </div>
      </div>

      {/* Right: decorative collage */}
      <div className="flex-shrink-0 relative w-full md:w-80 xl:w-96 h-52 md:h-64">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[160px] md:text-[200px] font-black text-primary/10 leading-none select-none">
            π
          </span>
        </div>
        <div className="absolute top-2 left-4 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1.5 text-white/80 text-sm font-mono border border-white/15">
          C = 2πr
        </div>
        <div className="absolute top-8 right-2 bg-primary/20 backdrop-blur-sm rounded-lg px-3 py-1.5 text-primary text-sm font-mono border border-primary/25">
          A = πr²
        </div>
        <div className="absolute bottom-10 left-8 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1.5 text-white/80 text-xs font-mono border border-white/15">
          e^(iπ) + 1 = 0
        </div>
        <div className="absolute bottom-4 right-8 bg-white/8 backdrop-blur-sm rounded-lg px-3 py-1.5 text-white/60 text-xs font-mono border border-white/10">
          3.14159265...
        </div>
        <div className="absolute top-3 right-16 bg-white/6 rounded-lg p-2 border border-white/10">
          <div className="w-10 h-8 bg-white/10 rounded grid grid-cols-3 gap-0.5 p-1">
            {CHIP_CELLS.map((id) => (
              <div key={id} className="bg-primary/30 rounded-sm" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
