import { Search } from "lucide-react";
import { useState } from "react";
import { PI_DIGITS } from "../lib/piDigits";
import SectionHeader from "./SectionHeader";

interface SearchResult {
  pos: number;
  snippet: string;
  matchLen: number;
  matchStart: number;
}

export default function ExplorerSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [jumpPos, setJumpPos] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [jumpContext, setJumpContext] = useState("");
  const [jumpActual, setJumpActual] = useState<number | null>(null);
  const [searchError, setSearchError] = useState("");
  const [searched, setSearched] = useState(false);
  const [activeTab, setActiveTab] = useState<"search" | "indexed">("search");

  const handleSearch = () => {
    if (!searchQuery) {
      setSearchError("Please enter a digit sequence.");
      return;
    }
    if (!/^\d+$/.test(searchQuery)) {
      setSearchError("Only digits (0–9) are allowed.");
      return;
    }
    setSearchError("");
    setSearched(true);
    const found: SearchResult[] = [];
    let searchFrom = 0;
    while (found.length < 5) {
      const idx = PI_DIGITS.indexOf(searchQuery, searchFrom);
      if (idx === -1) break;
      const snippetStart = Math.max(0, idx - 10);
      const snippetEnd = Math.min(
        PI_DIGITS.length,
        idx + searchQuery.length + 10,
      );
      found.push({
        pos: idx,
        snippet: PI_DIGITS.slice(snippetStart, snippetEnd),
        matchLen: searchQuery.length,
        matchStart: idx - snippetStart,
      });
      searchFrom = idx + 1;
    }
    setResults(found);
  };

  const handleJump = () => {
    const pos = Number.parseInt(jumpPos, 10);
    if (Number.isNaN(pos) || pos < 0) return;
    const start = Math.max(0, pos - 20);
    const end = Math.min(PI_DIGITS.length, pos + 80);
    setJumpContext(PI_DIGITS.slice(start, end));
    setJumpActual(pos);
  };

  // For digit stream, pre-compute match positions
  const streamDigits = PI_DIGITS.slice(0, 300).split("");
  const matchPositions = new Set<number>();
  if (searched && searchQuery) {
    for (const r of results) {
      for (let i = r.pos; i < r.pos + searchQuery.length && i < 300; i++) {
        matchPositions.add(i);
      }
    }
  }

  return (
    <div>
      <SectionHeader
        tag="Explorer"
        title="Search Inside π"
        subtitle="Find sequences of digits within the expansion of π, or jump directly to any position."
      />

      {/* Tabs */}
      <div className="flex gap-1 bg-muted p-1 rounded-xl w-fit mb-6">
        <button
          type="button"
          data-ocid="explorer.search_mode.tab"
          onClick={() => setActiveTab("search")}
          className={`px-5 py-2 rounded-lg text-sm font-semibold transition-colors ${
            activeTab === "search"
              ? "bg-card shadow-xs text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Search Mode
        </button>
        <button
          type="button"
          data-ocid="explorer.indexed_mode.tab"
          onClick={() => setActiveTab("indexed")}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === "indexed"
              ? "bg-card shadow-xs text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Indexed Mode
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Search inputs */}
        <div className="space-y-4">
          <div className="bg-card rounded-2xl p-5 shadow-card">
            <h3 className="font-semibold text-foreground mb-4">Search Mode</h3>
            <div className="flex gap-2 mb-2">
              <div className="relative flex-1">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  data-ocid="explorer.search_input"
                  type="text"
                  placeholder="Enter digit sequence (e.g. 314)"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="w-full pl-9 pr-3 py-2.5 bg-muted border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40"
                />
              </div>
              <button
                type="button"
                data-ocid="explorer.search_button"
                onClick={handleSearch}
                className="bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:shadow-orange flex-shrink-0"
              >
                Search
              </button>
            </div>
            {searchError && (
              <div
                data-ocid="explorer.search_input.error_state"
                className="text-red-400 text-xs mt-1"
              >
                {searchError}
              </div>
            )}
            <div className="text-xs text-muted-foreground mt-2">
              Search within the first {PI_DIGITS.length.toLocaleString()} digits
              of π.
            </div>
          </div>

          <div className="bg-card rounded-2xl p-5 shadow-card">
            <h3 className="font-semibold text-foreground mb-4">
              Jump to Position
            </h3>
            <div className="flex gap-2">
              <input
                data-ocid="explorer.jump_input"
                type="number"
                placeholder="Digit position (e.g. 100)"
                value={jumpPos}
                onChange={(e) => setJumpPos(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleJump()}
                className="flex-1 px-3 py-2.5 bg-muted border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40"
              />
              <button
                type="button"
                data-ocid="explorer.jump_button"
                onClick={handleJump}
                className="bg-muted hover:bg-secondary border border-border text-foreground px-4 py-2.5 rounded-xl text-sm font-semibold transition-all flex-shrink-0"
              >
                Go
              </button>
            </div>
            {jumpActual !== null && jumpContext && (
              <div className="mt-3 bg-muted rounded-xl p-3 font-mono text-xs break-all">
                <div className="text-muted-foreground mb-1">
                  Position {jumpActual}:
                </div>
                <span className="text-muted-foreground">
                  {jumpContext.slice(0, 20)}
                </span>
                <span className="bg-primary text-white px-0.5 rounded">
                  {jumpContext[20]}
                </span>
                <span className="text-foreground">{jumpContext.slice(21)}</span>
              </div>
            )}
          </div>

          {/* Results */}
          <div className="bg-card rounded-2xl p-5 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-foreground text-sm">Results</h3>
              <span className="text-xs text-muted-foreground">
                {searched
                  ? results.length > 0
                    ? `${results.length} found`
                    : "Not found"
                  : "No search yet"}
              </span>
            </div>
            {searched && results.length === 0 && (
              <div
                data-ocid="explorer.results_panel.empty_state"
                className="text-muted-foreground text-sm py-3 text-center"
              >
                Not found in the first {PI_DIGITS.length.toLocaleString()}{" "}
                digits. Try a shorter sequence!
              </div>
            )}
            {results.map((r) => (
              <div
                key={`result-${r.pos}`}
                className="mb-3 bg-muted rounded-xl p-3"
              >
                <div className="text-xs text-muted-foreground mb-1">
                  Found at position {r.pos}:
                </div>
                <div className="font-mono text-sm break-all">
                  <span className="text-muted-foreground">
                    {r.snippet.slice(0, r.matchStart)}
                  </span>
                  <span className="bg-primary text-white font-bold px-0.5 rounded">
                    {r.snippet.slice(r.matchStart, r.matchStart + r.matchLen)}
                  </span>
                  <span className="text-foreground">
                    {r.snippet.slice(r.matchStart + r.matchLen)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Digit stream */}
        <div className="bg-card rounded-2xl p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">π Digit Stream</h3>
            <span className="text-xs text-primary font-mono">
              First {Math.min(300, PI_DIGITS.length)} digits
            </span>
          </div>
          <div className="bg-muted rounded-xl p-4 font-mono text-sm leading-loose text-foreground break-all max-h-72 overflow-y-auto">
            {streamDigits.map((ch, pos) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: static pi digits, never reorder
                key={`stream-${pos}`}
                className={
                  matchPositions.has(pos)
                    ? "bg-primary text-white rounded"
                    : pos === 0
                      ? "text-primary font-bold"
                      : "text-foreground"
                }
              >
                {ch}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-primary rounded-sm" />
              <span className="text-xs text-muted-foreground">
                Search match
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-foreground rounded-sm" />
              <span className="text-xs text-muted-foreground">
                Other digits
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
