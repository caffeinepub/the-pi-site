import { Cpu } from "lucide-react";
import SectionHeader from "./SectionHeader";

const timeline = [
  {
    year: "2008",
    label: "Foundation",
    desc: "Raspberry Pi Foundation created to promote CS education.",
  },
  {
    year: "2012",
    label: "First Pi",
    desc: "Raspberry Pi Model B released at $35 — sold out in hours.",
  },
  {
    year: "2019",
    label: "Pi 4",
    desc: "Raspberry Pi 4 launched with up to 8GB RAM and USB 3.0.",
  },
  {
    year: "2023",
    label: "Pi 5",
    desc: "Raspberry Pi 5 released with a custom BCM2712 chip at 2.4 GHz.",
  },
];

const models = [
  {
    name: "Raspberry Pi 5",
    spec: "BCM2712, 4/8GB RAM, 2.4 GHz",
    badge: "Latest",
  },
  { name: "Raspberry Pi 4", spec: "BCM2711, up to 8GB RAM", badge: "Popular" },
  {
    name: "Raspberry Pi Zero 2W",
    spec: "RP3A0, 512MB, Wi-Fi",
    badge: "Compact",
  },
  {
    name: "Raspberry Pi Pico",
    spec: "RP2040 microcontroller, 264KB",
    badge: "Micro",
  },
];

const uses = [
  "Home media server",
  "Retro gaming console",
  "Network-wide ad blocker",
  "Weather station",
  "Robot controller",
  "Digital signage",
  "NAS storage",
  "Learning Linux / Python",
];

export default function RaspberrySection() {
  return (
    <div>
      <SectionHeader
        tag="Hardware"
        title="Raspberry Pi Computers"
        subtitle="Single-board computers that sparked a revolution in education, maker culture, and embedded computing worldwide."
      />

      {/* Horizontal timeline */}
      <div className="bg-card rounded-2xl p-6 shadow-card mb-6 overflow-x-auto">
        <h3 className="font-bold text-foreground mb-6">Development Timeline</h3>
        <div className="flex items-start gap-0 min-w-max md:min-w-0">
          {timeline.map((item, i) => (
            <div key={item.year} className="flex items-start flex-1">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-orange flex-shrink-0">
                  <Cpu size={16} className="text-white" />
                </div>
                <div className="w-0.5 h-4 bg-primary/20" />
                <div className="text-primary font-bold text-sm">
                  {item.year}
                </div>
                <div className="text-foreground font-semibold text-xs mt-0.5">
                  {item.label}
                </div>
                <div className="text-muted-foreground text-xs mt-1 max-w-[120px] text-center leading-relaxed">
                  {item.desc}
                </div>
              </div>
              {i < timeline.length - 1 && (
                <div className="flex-1 h-0.5 bg-primary/20 mt-5 mx-2" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Models + Uses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Models cards */}
        <div>
          <h3 className="font-bold text-foreground mb-4">Popular Models</h3>
          <div className="space-y-3">
            {models.map((model) => (
              <div
                key={model.name}
                className="bg-card rounded-xl p-4 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-4"
              >
                {/* Device placeholder */}
                <div className="w-14 h-10 bg-muted rounded-lg flex items-center justify-center flex-shrink-0 border border-border">
                  <Cpu size={20} className="text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-foreground text-sm">
                    {model.name}
                  </div>
                  <div className="text-muted-foreground text-xs">
                    {model.spec}
                  </div>
                </div>
                <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-0.5 rounded-full">
                  {model.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Uses */}
        <div>
          <h3 className="font-bold text-foreground mb-4">Common Uses</h3>
          <div className="bg-card rounded-2xl p-5 shadow-card">
            <div className="grid grid-cols-2 gap-2">
              {uses.map((use) => (
                <div
                  key={use}
                  className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2"
                >
                  <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                  <span className="text-sm text-foreground">{use}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
