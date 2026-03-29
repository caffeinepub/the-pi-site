import { Play, RefreshCw, Square } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import SectionHeader from "./SectionHeader";

const CANVAS_SIZE = 300;

interface ChartPoint {
  points: number;
  estimate: number;
}

export default function MonteCarloSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [totalPoints, setTotalPoints] = useState(0);
  const [insidePoints, setInsidePoints] = useState(0);
  const [estimate, setEstimate] = useState(0);
  const [estimateHistory, setEstimateHistory] = useState<ChartPoint[]>([]);
  const [batchSize, setBatchSize] = useState(1000);

  const totalRef = useRef(0);
  const insideRef = useRef(0);
  const runningRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const batchSizeRef = useRef(batchSize);

  // Keep batchSizeRef in sync
  useEffect(() => {
    batchSizeRef.current = batchSize;
  }, [batchSize]);

  const drawArc = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.strokeStyle = "rgba(244, 122, 31, 0.8)";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 3]);
    ctx.beginPath();
    ctx.arc(0, CANVAS_SIZE, CANVAS_SIZE, -Math.PI / 2, 0);
    ctx.stroke();
    ctx.setLineDash([]);
  }, []);

  const resetCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#0f1226";
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    drawArc();
  }, [drawArc]);

  const loop = useCallback(() => {
    if (!runningRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const batch = batchSizeRef.current;
    for (let i = 0; i < batch; i++) {
      const x = Math.random();
      const y = Math.random();
      const inside = x * x + y * y <= 1;
      if (inside) insideRef.current++;
      totalRef.current++;
      const px = x * CANVAS_SIZE;
      const py = (1 - y) * CANVAS_SIZE;
      ctx.fillStyle = inside ? "rgba(244,122,31,0.7)" : "rgba(100,100,130,0.5)";
      ctx.fillRect(px, py, 2, 2);
    }

    drawArc();

    const est = (4 * insideRef.current) / totalRef.current;
    setTotalPoints(totalRef.current);
    setInsidePoints(insideRef.current);
    setEstimate(est);
    setEstimateHistory((prev) => [
      ...prev.slice(-49),
      { points: totalRef.current, estimate: Number(est.toFixed(5)) },
    ]);

    rafRef.current = requestAnimationFrame(loop);
  }, [drawArc]);

  const handleStart = () => {
    runningRef.current = true;
    setIsRunning(true);
    rafRef.current = requestAnimationFrame(loop);
  };

  const handleStop = useCallback(() => {
    runningRef.current = false;
    setIsRunning(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  const handleReset = useCallback(() => {
    handleStop();
    totalRef.current = 0;
    insideRef.current = 0;
    setTotalPoints(0);
    setInsidePoints(0);
    setEstimate(0);
    setEstimateHistory([]);
    resetCanvas();
  }, [handleStop, resetCanvas]);

  useEffect(() => {
    resetCanvas();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [resetCanvas]);

  return (
    <div>
      <SectionHeader
        tag="Simulation"
        title="Monte Carlo π Simulator"
        subtitle="Estimate π by randomly placing points in a unit square and checking how many fall inside the quarter circle."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas + Chart */}
        <div className="lg:col-span-2 space-y-4">
          <canvas
            ref={canvasRef}
            width={CANVAS_SIZE}
            height={CANVAS_SIZE}
            className="rounded-2xl w-full max-w-[380px] mx-auto block"
            aria-label="Monte Carlo simulation canvas"
          />

          {/* Recharts */}
          <div className="bg-card rounded-2xl p-4 shadow-card">
            <div className="text-sm font-semibold text-foreground mb-2">
              π Estimate Convergence
            </div>
            {estimateHistory.length > 1 ? (
              <ResponsiveContainer width="100%" height={120}>
                <LineChart data={estimateHistory}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.1)"
                  />
                  <XAxis
                    dataKey="points"
                    tick={{ fontSize: 10 }}
                    stroke="rgba(255,255,255,0.3)"
                  />
                  <YAxis
                    domain={[2.5, 4]}
                    tick={{ fontSize: 10 }}
                    stroke="rgba(255,255,255,0.3)"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e2240",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 8,
                    }}
                    labelStyle={{ color: "rgba(255,255,255,0.7)" }}
                    itemStyle={{ color: "#F47A1F" }}
                  />
                  <ReferenceLine
                    y={Math.PI}
                    stroke="rgba(255,255,255,0.4)"
                    strokeDasharray="4 2"
                    label={{
                      value: "π",
                      fill: "rgba(255,255,255,0.5)",
                      fontSize: 12,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="estimate"
                    stroke="#F47A1F"
                    dot={false}
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[120px] flex items-center justify-center text-muted-foreground text-sm">
                Start the simulation to see convergence
              </div>
            )}
          </div>
        </div>

        {/* Controls + Stats */}
        <div className="space-y-4">
          <div className="bg-card rounded-2xl p-5 shadow-card">
            <h3 className="font-bold text-foreground mb-4">Controls</h3>
            <div className="flex gap-2 mb-4">
              <button
                type="button"
                data-ocid="montecarlo.start_button"
                onClick={isRunning ? handleStop : handleStart}
                className="flex-1 bg-primary hover:bg-primary/90 text-white py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all hover:shadow-orange"
              >
                {isRunning ? (
                  <Square size={14} />
                ) : (
                  <Play size={14} fill="white" />
                )}
                {isRunning ? "Stop" : "Start"}
              </button>
              <button
                type="button"
                data-ocid="montecarlo.stop_button"
                onClick={handleReset}
                className="flex-1 bg-muted border border-border hover:bg-secondary text-foreground py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <RefreshCw size={14} />
                Reset
              </button>
            </div>
            <div>
              <label
                htmlFor="points-range"
                className="text-sm font-semibold text-foreground block mb-1.5"
              >
                Points per batch:{" "}
                <span className="text-primary">
                  {batchSize.toLocaleString()}
                </span>
              </label>
              <input
                id="points-range"
                data-ocid="montecarlo.points_input"
                type="range"
                min="100"
                max="10000"
                value={batchSize}
                onChange={(e) => setBatchSize(Number(e.target.value))}
                step="100"
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>100</span>
                <span>10,000</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div
              data-ocid="montecarlo.points_card"
              className="pi-watermark bg-card rounded-2xl p-4 shadow-card text-center"
            >
              <div className="text-2xl font-black text-foreground">
                {totalPoints.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                Total Points
              </div>
            </div>
            <div
              data-ocid="montecarlo.pi_estimate_card"
              className="pi-watermark bg-sidebar rounded-2xl p-4 shadow-card text-center"
            >
              <div className="text-xl font-black text-primary">
                {estimate > 0 ? estimate.toFixed(5) : "—"}
              </div>
              <div className="text-xs text-white/40 mt-0.5">Est. π</div>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-4 shadow-card">
            <h4 className="font-semibold text-foreground text-sm mb-2">
              How it works
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Random points are placed in a unit square. The ratio of points
              inside the quarter circle (x²+y²≤1) to total points, multiplied by
              4, estimates π.
            </p>
            <div className="mt-2 p-2 bg-muted rounded-lg font-mono text-xs text-center text-foreground">
              π ≈ 4 × (inside / total)
            </div>
            {totalPoints > 0 && (
              <div className="mt-2 text-xs text-muted-foreground text-center">
                Inside:{" "}
                <span className="text-primary font-semibold">
                  {insidePoints.toLocaleString()}
                </span>{" "}
                / {totalPoints.toLocaleString()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
