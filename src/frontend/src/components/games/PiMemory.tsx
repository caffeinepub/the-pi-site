import { useCallback, useEffect, useRef, useState } from "react";
import { PI_DIGITS } from "../../lib/piDigits";

type GameState = "idle" | "showing" | "input" | "win" | "lose";

const DIGIT_COLORS = Array.from({ length: 10 }, (_, i) => {
  const hue = i * 36;
  return `hsl(${hue}, 70%, 55%)`;
});

const DIGIT_COLORS_DIM = Array.from({ length: 10 }, (_, i) => {
  const hue = i * 36;
  return `hsl(${hue}, 30%, 25%)`;
});

export default function PiMemory() {
  const [gameState, setGameState] = useState<GameState>("idle");
  const [round, setRound] = useState(3);
  const [score, setScore] = useState(0);
  const [activeButton, setActiveButton] = useState<number | null>(null);
  const [playerInputIndex, setPlayerInputIndex] = useState(0);
  const [wrongFlash, setWrongFlash] = useState(false);
  const sequenceRef = useRef<number[]>([]);

  const flashButton = useCallback((digit: number, duration = 600) => {
    return new Promise<void>((resolve) => {
      setActiveButton(digit);
      setTimeout(() => {
        setActiveButton(null);
        setTimeout(resolve, 150);
      }, duration);
    });
  }, []);

  const showSequence = useCallback(
    async (seq: number[]) => {
      setGameState("showing");
      await new Promise((r) => setTimeout(r, 500));
      for (const digit of seq) {
        await flashButton(digit);
      }
      setGameState("input");
    },
    [flashButton],
  );

  const beginGame = useCallback(
    (startRound = 3) => {
      const seq = Array.from({ length: startRound }, (_, i) =>
        Number.parseInt(PI_DIGITS[i + 1], 10),
      );
      sequenceRef.current = seq;
      setRound(startRound);
      setPlayerInputIndex(0);
      setScore(0);
      showSequence(seq);
    },
    [showSequence],
  );

  const handleDigitClick = useCallback(
    (digit: number) => {
      if (gameState !== "input") return;
      const seq = sequenceRef.current;
      const idx = playerInputIndex;
      flashButton(digit, 200);
      if (digit !== seq[idx]) {
        setWrongFlash(true);
        setTimeout(() => setWrongFlash(false), 600);
        setScore(idx);
        setGameState("lose");
        return;
      }
      if (idx + 1 === seq.length) {
        const newScore = idx + 1;
        setScore(newScore);
        const newRound = round + 1;
        setRound(newRound);
        const newSeq = Array.from({ length: newRound }, (_, i) =>
          Number.parseInt(PI_DIGITS[i + 1], 10),
        );
        sequenceRef.current = newSeq;
        setPlayerInputIndex(0);
        showSequence(newSeq);
      } else {
        setPlayerInputIndex(idx + 1);
      }
    },
    [gameState, playerInputIndex, round, flashButton, showSequence],
  );

  // Keyboard support
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key >= "0" && e.key <= "9") {
        handleDigitClick(Number.parseInt(e.key, 10));
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleDigitClick]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Round: <span className="text-foreground font-bold">{round}</span>
          {" | "}Score: <span className="text-primary font-bold">{score}</span>
        </div>
        <div className="text-xs text-muted-foreground">
          {gameState === "idle" && "Press Start to play"}
          {gameState === "showing" && "Watch the sequence..."}
          {gameState === "input" &&
            `Enter digit ${playerInputIndex + 1} of ${sequenceRef.current.length}`}
          {gameState === "lose" && (
            <span className="text-red-400">Wrong! Game Over</span>
          )}
          {gameState === "win" && (
            <span className="text-green-400">You win!</span>
          )}
        </div>
      </div>

      {/* Digit buttons */}
      <div
        className={`grid grid-cols-5 gap-2 p-4 rounded-xl transition-all duration-200 ${
          wrongFlash ? "bg-red-500/20" : "bg-muted/50"
        }`}
      >
        {Array.from({ length: 10 }, (_, i) => (
          <button
            // biome-ignore lint/suspicious/noArrayIndexKey: 10 fixed digit buttons, never reorder
            key={`digit-${i}`}
            type="button"
            data-ocid={`memory.digit_button.${i + 1}`}
            onClick={() => handleDigitClick(i)}
            disabled={gameState !== "input"}
            className="h-12 rounded-xl font-bold text-lg transition-all duration-150 border-2"
            style={{
              backgroundColor:
                activeButton === i ? DIGIT_COLORS[i] : DIGIT_COLORS_DIM[i],
              borderColor: activeButton === i ? DIGIT_COLORS[i] : "transparent",
              color: activeButton === i ? "white" : "rgba(255,255,255,0.5)",
              transform: activeButton === i ? "scale(1.1)" : "scale(1)",
              boxShadow:
                activeButton === i ? `0 0 16px ${DIGIT_COLORS[i]}` : "none",
            }}
          >
            {i}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          data-ocid="memory.start_button"
          onClick={() => beginGame(3)}
          className="flex-1 bg-primary hover:bg-primary/90 text-white py-2.5 rounded-xl text-sm font-semibold transition-all"
        >
          {gameState === "idle" || gameState === "lose"
            ? "Start Game"
            : "Restart"}
        </button>
      </div>
      <p className="text-xs text-muted-foreground">
        Sequence uses digits of π: {PI_DIGITS.slice(1, round + 2)}... Press 0–9
        keys or click buttons.
      </p>
    </div>
  );
}
