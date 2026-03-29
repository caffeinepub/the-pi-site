import { Download, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { PI_DIGITS } from "../lib/piDigits";
import SectionHeader from "./SectionHeader";
import SymphonySection from "./SymphonySection";

type ColorMode =
  | "Spectral Wave"
  | "Monochrome Spiral"
  | "Thermal Heat Map"
  | "Ocean Depths";

const MODES: ColorMode[] = [
  "Spectral Wave",
  "Monochrome Spiral",
  "Thermal Heat Map",
  "Ocean Depths",
];

function drawArt(
  canvas: HTMLCanvasElement,
  mode: ColorMode,
  complexity: number,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#0a0d1a";
  ctx.fillRect(0, 0, W, H);

  const numDigits = complexity * 500;
  const digits = PI_DIGITS.slice(0, Math.min(numDigits, PI_DIGITS.length));

  if (mode === "Spectral Wave") {
    const cols = Math.ceil(Math.sqrt(digits.length));
    const cellSize = Math.floor(Math.min(W, H) / cols);
    for (let i = 0; i < digits.length; i++) {
      const d = Number.parseInt(digits[i], 10);
      if (Number.isNaN(d)) continue;
      const hue = d * 36;
      ctx.fillStyle = `hsl(${hue}, 80%, 55%)`;
      const x = (i % cols) * cellSize;
      const y = Math.floor(i / cols) * cellSize;
      ctx.fillRect(x, y, cellSize - 1, cellSize - 1);
    }
  } else if (mode === "Monochrome Spiral") {
    const cx = W / 2;
    const cy = H / 2;
    ctx.lineWidth = 1.5;
    for (let i = 0; i < digits.length; i++) {
      const d = Number.parseInt(digits[i], 10);
      if (Number.isNaN(d)) continue;
      const angle = (i / digits.length) * Math.PI * 20;
      const radius = (i / digits.length) * (Math.min(W, H) / 2 - 10);
      const len = (d / 9) * 12 + 4;
      const x1 = cx + Math.cos(angle) * radius;
      const y1 = cy + Math.sin(angle) * radius;
      const x2 = cx + Math.cos(angle) * (radius + len);
      const y2 = cy + Math.sin(angle) * (radius + len);
      const bright = 30 + d * 7;
      ctx.strokeStyle = `hsl(0, 0%, ${bright}%)`;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  } else if (mode === "Thermal Heat Map") {
    const cols = Math.ceil(Math.sqrt(digits.length));
    const cellSize = Math.floor(Math.min(W, H) / cols);
    for (let i = 0; i < digits.length; i++) {
      const d = Number.parseInt(digits[i], 10);
      if (Number.isNaN(d)) continue;
      const t = d / 9;
      const r = Math.floor(t * 244 + 11);
      const g = Math.floor(t * 122);
      const b = Math.floor((1 - t) * 80);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      const x = (i % cols) * cellSize;
      const y = Math.floor(i / cols) * cellSize;
      ctx.fillRect(x, y, cellSize - 1, cellSize - 1);
    }
  } else if (mode === "Ocean Depths") {
    const cols = Math.ceil(Math.sqrt(digits.length));
    const cellSize = Math.floor(Math.min(W, H) / cols);
    for (let i = 0; i < digits.length; i++) {
      const d = Number.parseInt(digits[i], 10);
      if (Number.isNaN(d)) continue;
      const hue = 190 + d * 5;
      const light = 20 + d * 5;
      ctx.fillStyle = `hsl(${hue}, 70%, ${light}%)`;
      const x = (i % cols) * cellSize;
      const y = Math.floor(i / cols) * cellSize;
      ctx.fillRect(x, y, cellSize - 1, cellSize - 1);
    }
  }
}

export default function ArtSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<ColorMode>("Spectral Wave");
  const [complexity, setComplexity] = useState(7);

  const generate = useCallback(() => {
    if (canvasRef.current) {
      drawArt(canvasRef.current, mode, complexity);
    }
  }, [mode, complexity]);

  useEffect(() => {
    generate();
  }, [generate]);

  const savePng = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = "pi-art.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <div>
      <SectionHeader
        tag="Creative"
        title="Infinite Pi Art"
        subtitle="Generative visualizations and musical compositions derived from the digits of π."
      />

      {/* Pi Art */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Canvas */}
        <div className="lg:col-span-2">
          <canvas
            ref={canvasRef}
            width={600}
            height={320}
            className="rounded-2xl w-full"
            aria-label="Generative art canvas based on π digits"
          />
        </div>

        {/* Controls */}
        <div className="bg-card rounded-2xl p-5 shadow-card">
          <h3 className="font-bold text-foreground mb-4">Control Panel</h3>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="color-mode-select"
                className="text-sm font-semibold text-foreground block mb-1.5"
              >
                Color Mode
              </label>
              <select
                id="color-mode-select"
                data-ocid="art.select"
                value={mode}
                onChange={(e) => setMode(e.target.value as ColorMode)}
                className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-sm text-foreground appearance-none focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                {MODES.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="complexity-range"
                className="text-sm font-semibold text-foreground block mb-1.5"
              >
                Complexity{" "}
                <span className="text-primary font-mono">{complexity}</span>
              </label>
              <input
                id="complexity-range"
                data-ocid="art.complexity_input"
                type="range"
                min="1"
                max="10"
                value={complexity}
                onChange={(e) => setComplexity(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Simple</span>
                <span>Complex</span>
              </div>
            </div>
            <button
              type="button"
              data-ocid="art.primary_button"
              onClick={generate}
              className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all hover:shadow-orange"
            >
              <RefreshCw size={15} />
              Generate
            </button>
            <button
              type="button"
              data-ocid="art.save_button"
              onClick={savePng}
              className="w-full bg-muted hover:bg-secondary border border-border text-foreground font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all"
            >
              <Download size={15} />
              Save PNG
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-4 p-3 bg-muted rounded-lg leading-relaxed">
            Generative art based on π digits — each digit maps to a color,
            direction, or shape parameter.
          </p>
        </div>
      </div>

      {/* Pi Symphony */}
      <SymphonySection />
    </div>
  );
}
