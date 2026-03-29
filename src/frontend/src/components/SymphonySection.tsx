import { Minus, Music, Pause, Play, Plus } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { PI_DIGITS } from "../lib/piDigits";

const NOTE_FREQUENCIES = [
  261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25, 783.99, 880,
];

export default function SymphonySection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(120);
  const [octaveShift, setOctaveShift] = useState(0);
  const [currentDigitIndex, setCurrentDigitIndex] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const digitIndexRef = useRef(0);
  const bpmRef = useRef(bpm);
  const octaveRef = useRef(octaveShift);
  const isPlayingRef = useRef(false);

  useEffect(() => {
    bpmRef.current = bpm;
  }, [bpm]);
  useEffect(() => {
    octaveRef.current = octaveShift;
  }, [octaveShift]);

  const drawWaveform = useCallback(() => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    if (!canvas || !analyser) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyser.getByteTimeDomainData(dataArray);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(15, 18, 38, 0.95)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#F47A1F";
    ctx.beginPath();
    const sliceWidth = canvas.width / bufferLength;
    let x = 0;
    for (let i = 0; i < bufferLength; i++) {
      const v = (dataArray[i] ?? 128) / 128.0;
      const y = (v * canvas.height) / 2;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      x += sliceWidth;
    }
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();
    if (isPlayingRef.current) {
      animFrameRef.current = requestAnimationFrame(drawWaveform);
    }
  }, []);

  const playNote = useCallback((digit: number) => {
    const ctx = audioCtxRef.current;
    const gainNode = gainRef.current;
    const analyser = analyserRef.current;
    if (!ctx || !gainNode || !analyser) return;
    const freq = NOTE_FREQUENCIES[digit] * 2 ** octaveRef.current;
    const osc = ctx.createOscillator();
    const envGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    envGain.gain.setValueAtTime(0, ctx.currentTime);
    envGain.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 0.01);
    envGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.15);
    osc.connect(envGain);
    envGain.connect(analyser);
    analyser.connect(gainNode);
    gainNode.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.2);
  }, []);

  const stopPlayback = useCallback(() => {
    isPlayingRef.current = false;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
  }, []);

  const startPlayback = useCallback(() => {
    if (!audioCtxRef.current) {
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;
      const gain = ctx.createGain();
      gain.gain.value = 1;
      gainRef.current = gain;
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") ctx.resume();

    isPlayingRef.current = true;
    drawWaveform();

    intervalRef.current = setInterval(() => {
      const idx = digitIndexRef.current;
      const digit = Number.parseInt(PI_DIGITS[idx % PI_DIGITS.length], 10);
      if (!Number.isNaN(digit)) playNote(digit);
      const newIdx = idx + 1;
      digitIndexRef.current = newIdx;
      setCurrentDigitIndex(newIdx);
    }, 60000 / bpmRef.current);
  }, [drawWaveform, playNote]);

  const handleToggle = () => {
    if (isPlaying) {
      stopPlayback();
      setIsPlaying(false);
    } else {
      startPlayback();
      setIsPlaying(true);
    }
  };

  // When bpm changes while playing, restart interval
  const handleBpmChange = (newBpm: number) => {
    setBpm(newBpm);
    bpmRef.current = newBpm;
    if (isPlaying) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        const idx = digitIndexRef.current;
        const digit = Number.parseInt(PI_DIGITS[idx % PI_DIGITS.length], 10);
        if (!Number.isNaN(digit)) playNote(digit);
        const newIdx = idx + 1;
        digitIndexRef.current = newIdx;
        setCurrentDigitIndex(newIdx);
      }, 60000 / newBpm);
    }
  };

  useEffect(() => {
    return () => {
      stopPlayback();
      audioCtxRef.current?.close();
    };
  }, [stopPlayback]);

  const currentDigit = PI_DIGITS[currentDigitIndex % PI_DIGITS.length];

  return (
    <div className="bg-sidebar rounded-2xl p-6 shadow-card">
      <div className="flex items-center gap-2 mb-4">
        <Music size={18} className="text-primary" />
        <h3 className="font-bold text-white text-lg">Pi Symphony</h3>
        <span className="bg-primary/20 text-primary text-xs px-2 py-0.5 rounded-full">
          Music
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              data-ocid="symphony.toggle_button"
              onClick={handleToggle}
              className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:shadow-orange hover:scale-105 transition-all"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause size={16} className="text-white" />
              ) : (
                <Play size={16} fill="white" className="text-white" />
              )}
            </button>
            <div className="text-white/60 text-xs font-mono">
              Digit:{" "}
              <span className="text-primary font-bold text-base">
                {currentDigit}
              </span>{" "}
              <span className="text-white/30">#{currentDigitIndex}</span>
            </div>
          </div>

          <div>
            <label
              htmlFor="symphony-tempo"
              className="text-xs font-semibold text-white/60 block mb-1.5"
            >
              Tempo: <span className="text-primary font-mono">{bpm} BPM</span>
            </label>
            <input
              id="symphony-tempo"
              data-ocid="symphony.tempo_input"
              type="range"
              min="60"
              max="180"
              value={bpm}
              onChange={(e) => handleBpmChange(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-white/30 mt-1">
              <span>60</span>
              <span>120</span>
              <span>180</span>
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-white/60 mb-1.5">
              Octave Shift:{" "}
              <span className="text-primary font-mono">
                {octaveShift > 0 ? `+${octaveShift}` : octaveShift}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-ocid="symphony.octave_down_button"
                onClick={() => setOctaveShift((o) => Math.max(-2, o - 1))}
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 text-white transition-all"
                aria-label="Octave down"
              >
                <Minus size={14} />
              </button>
              <span className="text-white font-mono text-sm w-6 text-center">
                {octaveShift}
              </span>
              <button
                type="button"
                data-ocid="symphony.octave_up_button"
                onClick={() => setOctaveShift((o) => Math.min(2, o + 1))}
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 text-white transition-all"
                aria-label="Octave up"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Waveform */}
        <div>
          <div className="text-xs text-white/40 mb-2">
            Waveform Visualization
          </div>
          <canvas
            ref={canvasRef}
            width={300}
            height={96}
            className="rounded-xl border border-white/10 w-full"
            aria-label="Audio waveform visualizer"
          />
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="bg-white/6 rounded-lg p-2 text-center">
              <div className="text-primary font-bold text-sm font-mono">
                {PI_DIGITS.slice(
                  currentDigitIndex % PI_DIGITS.length,
                  (currentDigitIndex % PI_DIGITS.length) + 6,
                )}
              </div>
              <div className="text-white/30 text-xs">Digit sequence</div>
            </div>
            <div className="bg-white/6 rounded-lg p-2 text-center">
              <div className="text-white/70 font-bold text-sm">{bpm} BPM</div>
              <div className="text-white/30 text-xs">Current tempo</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
