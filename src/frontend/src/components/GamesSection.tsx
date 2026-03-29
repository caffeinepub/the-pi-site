import { Lock, Trophy, Zap } from "lucide-react";
import { useState } from "react";
import SectionHeader from "./SectionHeader";
import PatternLock from "./games/PatternLock";
import PiMemory from "./games/PiMemory";
import RunnerGame from "./games/RunnerGame";

type GameTab = "memory" | "pattern" | "runner";

const gameMeta = [
  {
    id: "memory" as GameTab,
    icon: <Trophy size={20} className="text-primary" />,
    title: "Memory Game",
    description:
      "Watch the π-digit sequence light up, then repeat it. Each round adds one more digit!",
    difficulty: "Easy",
    category: "Memory",
  },
  {
    id: "pattern" as GameTab,
    icon: <Lock size={20} className="text-primary" />,
    title: "Pattern Lock",
    description:
      "Enter the next N digits of π to unlock each level. The sequence grows harder!",
    difficulty: "Medium",
    category: "Puzzle",
  },
  {
    id: "runner" as GameTab,
    icon: <Zap size={20} className="text-primary" />,
    title: "Runner Game",
    description:
      "Jump over obstacles whose heights are determined by π digits. Press Space or tap to jump!",
    difficulty: "Hard",
    category: "Action",
  },
];

const difficultyColor: Record<string, string> = {
  Easy: "bg-emerald-50 text-emerald-600 border-emerald-200",
  Medium: "bg-amber-50 text-amber-600 border-amber-200",
  Hard: "bg-rose-50 text-rose-600 border-rose-200",
};

export default function GamesSection() {
  const [activeTab, setActiveTab] = useState<GameTab>("memory");

  return (
    <div>
      <SectionHeader
        tag="Games"
        title="Pi Games"
        subtitle="Fun interactive games themed around π. Learn the digits while you play!"
      />

      {/* Game selector tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {gameMeta.map((game) => (
          <button
            key={game.id}
            type="button"
            data-ocid={`games.${game.id}.tab`}
            onClick={() => setActiveTab(game.id)}
            className={`bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 group text-left p-5 border-2 ${
              activeTab === game.id ? "border-primary" : "border-transparent"
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                {game.icon}
                <h3 className="font-bold text-foreground text-base">
                  {game.title}
                </h3>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${difficultyColor[game.difficulty]}`}
                >
                  {game.difficulty}
                </span>
                <span className="text-xs text-muted-foreground">
                  {game.category}
                </span>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {game.description}
            </p>
          </button>
        ))}
      </div>

      {/* Active game */}
      <div className="bg-card rounded-2xl p-6 shadow-card">
        <div className="flex items-center gap-2 mb-4">
          {gameMeta.find((g) => g.id === activeTab)?.icon}
          <h3 className="font-bold text-foreground text-lg">
            {gameMeta.find((g) => g.id === activeTab)?.title}
          </h3>
        </div>
        {activeTab === "memory" && <PiMemory />}
        {activeTab === "pattern" && <PatternLock />}
        {activeTab === "runner" && <RunnerGame />}
      </div>
    </div>
  );
}
