import { useState } from "react";
import { PI_DIGITS } from "../../lib/piDigits";

export default function PatternLock() {
  const [level, setLevel] = useState(1);
  const [attempts, setAttempts] = useState(0);
  const [entered, setEntered] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "wrong" | "correct">("idle");
  const [shake, setShake] = useState(false);

  const sequenceLength = 3 + level;
  const offset = (level * 7) % (PI_DIGITS.length - 20);
  const targetSequence = PI_DIGITS.slice(offset, offset + sequenceLength);

  const handleKey = (key: string) => {
    if (status === "correct") return;
    if (key === "backspace") {
      setEntered((prev) => prev.slice(0, -1));
      return;
    }
    if (key === "clear") {
      setEntered([]);
      setStatus("idle");
      return;
    }
    if (entered.length >= sequenceLength) return;
    setEntered((prev) => [...prev, key]);
  };

  const handleSubmit = () => {
    const input = entered.join("");
    setAttempts((a) => a + 1);
    if (input === targetSequence) {
      setStatus("correct");
    } else {
      setStatus("wrong");
      setShake(true);
      setTimeout(() => {
        setShake(false);
        setEntered([]);
        setStatus("idle");
      }, 700);
    }
  };

  const handleNextLevel = () => {
    setLevel((l) => l + 1);
    setEntered([]);
    setStatus("idle");
    setAttempts(0);
  };

  const keys = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0"];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm">
          Level: <span className="text-primary font-bold">{level}</span>
          {" | "}Attempts:{" "}
          <span className="text-foreground font-bold">{attempts}</span>
        </div>
        <div className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-mono">
          Enter next {sequenceLength} digits of π
        </div>
      </div>

      {/* Hint */}
      <div className="bg-muted rounded-xl p-3 text-center">
        <div className="text-xs text-muted-foreground mb-1">
          Starting at position {offset} of π
        </div>
        <div className="font-mono text-sm text-foreground">
          π[{offset}…{offset + sequenceLength - 1}] ={" "}
          <span className="text-primary font-bold">?</span>
        </div>
      </div>

      {/* Input display */}
      <div
        className={`flex gap-2 justify-center p-3 rounded-xl transition-all duration-200 ${
          shake
            ? "animate-pulse bg-red-500/20"
            : status === "correct"
              ? "bg-green-500/20"
              : "bg-muted"
        }`}
      >
        {Array.from({ length: sequenceLength }, (_, i) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed-length slots, never reorder
            key={`slot-${i}`}
            className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center font-bold text-lg transition-all ${
              entered[i] !== undefined
                ? status === "wrong"
                  ? "border-red-400 bg-red-400/10 text-red-400"
                  : status === "correct"
                    ? "border-green-400 bg-green-400/10 text-green-400"
                    : "border-primary bg-primary/10 text-primary"
                : "border-border text-muted-foreground"
            }`}
          >
            {entered[i] ?? "·"}
          </div>
        ))}
      </div>

      {status === "correct" && (
        <div className="text-center">
          <div className="text-green-400 font-bold text-lg mb-1">
            Unlocked! 🔓
          </div>
          <div className="text-muted-foreground text-sm">
            The sequence was:{" "}
            <span className="font-mono text-primary">{targetSequence}</span>
          </div>
        </div>
      )}
      {status === "wrong" && (
        <div className="text-center text-red-400 text-sm">
          Wrong sequence, try again
        </div>
      )}

      {/* Keypad */}
      <div className="grid grid-cols-3 gap-2">
        {keys.map((k) => (
          <button
            key={`key-${k}`}
            type="button"
            data-ocid={`patternlock.key_button.${Number(k) + 1}`}
            onClick={() => handleKey(k)}
            className="h-12 bg-muted hover:bg-secondary border border-border rounded-xl font-bold text-lg transition-all hover:border-primary/40"
          >
            {k}
          </button>
        ))}
        <button
          type="button"
          data-ocid="patternlock.backspace_button"
          onClick={() => handleKey("backspace")}
          className="h-12 bg-muted hover:bg-secondary border border-border rounded-xl text-sm font-semibold transition-all"
        >
          ⌫
        </button>
        <button
          type="button"
          data-ocid="patternlock.clear_button"
          onClick={() => handleKey("clear")}
          className="h-12 bg-muted hover:bg-secondary border border-border rounded-xl text-xs font-semibold transition-all"
        >
          Clear
        </button>
      </div>

      <div className="flex gap-2">
        {status === "correct" ? (
          <button
            type="button"
            data-ocid="patternlock.next_button"
            onClick={handleNextLevel}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-xl text-sm font-semibold transition-all"
          >
            Next Level →
          </button>
        ) : (
          <button
            type="button"
            data-ocid="patternlock.submit_button"
            onClick={handleSubmit}
            disabled={entered.length !== sequenceLength}
            className="flex-1 bg-primary hover:bg-primary/90 text-white py-2.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-50"
          >
            Submit
          </button>
        )}
      </div>
    </div>
  );
}
