import { useCallback, useEffect, useRef, useState } from "react";
import { PI_DIGITS } from "../../lib/piDigits";

const W = 480;
const H = 200;
const GROUND = H - 30;
const PLAYER_X = 60;
const PLAYER_W = 30;
const PLAYER_H = 30;
const GRAVITY = 0.5;
const JUMP_VEL = -10;
const OBS_W = 20;

interface Obstacle {
  x: number;
  h: number;
}

type GameStatus = "start" | "playing" | "over";

export default function RunnerGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    status: "start" as GameStatus,
    playerY: GROUND - PLAYER_H,
    velY: 0,
    onGround: true,
    obstacles: [] as Obstacle[],
    score: 0,
    digitIndex: 0,
    framesSinceLastObs: 0,
  });
  const rafRef = useRef<number | null>(null);
  const [displayScore, setDisplayScore] = useState(0);
  const [gameStatus, setGameStatus] = useState<GameStatus>("start");

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const s = stateRef.current;

    ctx.fillStyle = "#0f1226";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#1e2240";
    ctx.fillRect(0, GROUND, W, H - GROUND);

    ctx.fillStyle = "#F47A1F";
    ctx.fillRect(PLAYER_X, s.playerY, PLAYER_W, PLAYER_H);

    for (const obs of s.obstacles) {
      ctx.fillStyle = "#4a3f8a";
      ctx.fillRect(obs.x, GROUND - obs.h, OBS_W, obs.h);
    }

    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.font = "14px monospace";
    ctx.fillText(`Score: ${Math.floor(s.score)}`, 10, 20);

    if (s.status === "start") {
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.font = "bold 16px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Press Space or Tap to Start", W / 2, H / 2);
      ctx.textAlign = "left";
    } else if (s.status === "over") {
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#F47A1F";
      ctx.font = "bold 20px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        `Game Over! Score: ${Math.floor(s.score)}`,
        W / 2,
        H / 2 - 10,
      );
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.font = "14px sans-serif";
      ctx.fillText("Press Space or Tap to Restart", W / 2, H / 2 + 20);
      ctx.textAlign = "left";
    }
  }, []);

  const gameLoop = useCallback(() => {
    const s = stateRef.current;
    if (s.status !== "playing") {
      drawFrame();
      rafRef.current = requestAnimationFrame(gameLoop);
      return;
    }

    s.velY += GRAVITY;
    s.playerY += s.velY;
    if (s.playerY >= GROUND - PLAYER_H) {
      s.playerY = GROUND - PLAYER_H;
      s.velY = 0;
      s.onGround = true;
    } else {
      s.onGround = false;
    }

    const speed = 3 + s.score / 500;
    s.framesSinceLastObs++;
    const spawnInterval = Math.max(40, 90 - Math.floor(s.score / 200));
    if (s.framesSinceLastObs > spawnInterval) {
      s.framesSinceLastObs = 0;
      const digit = Number.parseInt(
        PI_DIGITS[s.digitIndex % PI_DIGITS.length],
        10,
      );
      s.digitIndex++;
      const h = (digit / 9) * 80 + 20;
      s.obstacles.push({ x: W, h });
    }

    for (const obs of s.obstacles) {
      obs.x -= speed;
    }
    s.obstacles = s.obstacles.filter((o) => o.x > -OBS_W);

    for (const obs of s.obstacles) {
      const px = PLAYER_X;
      const py = s.playerY;
      const ox = obs.x;
      const oy = GROUND - obs.h;
      if (
        px < ox + OBS_W &&
        px + PLAYER_W > ox &&
        py < oy + obs.h &&
        py + PLAYER_H > oy
      ) {
        s.status = "over";
        setGameStatus("over");
        setDisplayScore(Math.floor(s.score));
      }
    }

    s.score += 1;
    setDisplayScore(Math.floor(s.score));

    drawFrame();
    rafRef.current = requestAnimationFrame(gameLoop);
  }, [drawFrame]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [gameLoop]);

  const jump = useCallback(() => {
    const s = stateRef.current;
    if (s.status === "start" || s.status === "over") {
      stateRef.current = {
        status: "playing",
        playerY: GROUND - PLAYER_H,
        velY: 0,
        onGround: true,
        obstacles: [],
        score: 0,
        digitIndex: 0,
        framesSinceLastObs: 0,
      };
      setGameStatus("playing");
      setDisplayScore(0);
    } else if (s.onGround) {
      s.velY = JUMP_VEL;
      s.onGround = false;
    }
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.key === " ") {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [jump]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">
          Score: <span className="text-primary font-bold">{displayScore}</span>
        </span>
        <span className="text-xs text-muted-foreground">
          {gameStatus === "start" && "Tap or press Space to start"}
          {gameStatus === "playing" && "Space / Tap to jump"}
          {gameStatus === "over" && "Game Over — tap to restart"}
        </span>
      </div>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: keyboard handled via window listener */}
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="rounded-xl border border-border w-full cursor-pointer"
        onClick={jump}
        aria-label="Pi runner game canvas"
        style={{ maxWidth: "100%" }}
      />
      <p className="text-xs text-muted-foreground">
        Obstacle heights are determined by consecutive digits of π.
      </p>
    </div>
  );
}
