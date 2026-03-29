# The Pi Site — Full Interactivity Build

## Current State
Static UI with all 8 sections as visual placeholders. No JS functionality in Art, Symphony, Explorer, MonteCarlo, or Games sections. Available libs: React 19, Canvas API, Web Audio API, Recharts, motion, Zustand, next-themes.

## Requested Changes (Diff)

### Add
- piDigits.ts with first 10k pi digits string
- IntersectionObserver scroll tracking in App.tsx
- Dark mode toggle with next-themes
- Real Canvas art generator (digit→HSL color grid)
- Pi Symphony Web Audio API (pentatonic, play/pause, tempo, waveform viz)
- Real Pi Explorer (search + jump + highlight)
- Real Monte Carlo canvas simulation + Recharts chart
- Three working games: Pi Memory (Simon), Pattern Lock, Runner (canvas)

### Modify
- App.tsx: IntersectionObserver + ThemeProvider
- ArtSection: real canvas art + import SymphonySection
- ExplorerSection: wire search and jump
- MonteCarloSection: real canvas + chart
- GamesSection: working games inline

### Remove
- Static placeholder arrays and disabled buttons

## Implementation Plan
1. Create src/frontend/src/lib/piDigits.ts with 10k digits
2. Add ThemeProvider in main.tsx + dark mode toggle in Sidebar
3. Add IntersectionObserver scroll tracking in App.tsx
4. Real art canvas (Canvas API, grid colored squares from pi digits)
5. SymphonySection.tsx with Web Audio API + AnalyserNode waveform
6. Real ExplorerSection (search indexOf, jump, highlight matches)
7. Real MonteCarloSection (requestAnimationFrame canvas + Recharts LineChart)
8. GamesSection: PiMemory, PatternLock, RunnerGame sub-components
9. Validate and build
