# Lumina Remotion

Video showcase for [Lumina Engine](https://github.com/lumina-bevan/lumina-engine-fe) - a private trading interface built on Miden zkVM.

## Scenes

| Scene | Duration | Description |
|-------|----------|-------------|
| Intro | 4s | Animated logo and tagline |
| Features | 5s | Key feature cards (Private Transfers, Atomic Swaps, Partial Fills, etc.) |
| TradeShowcase | 12s | Swap interface → Partial fill quotes → Limit orders |
| PrivateShowcase | 10s | Send transfers → Payment requests → Transaction history |
| Architecture | 6s | Code layer diagram (Components → Contexts → Hooks → Providers → SDK → API) |
| DataFlow | 6s | Transaction flow (Intent → Build Note → Generate Proof → Submit → Settlement) |
| Outro | 4s | Closing with branding |

**Total runtime:** ~47 seconds

## Getting Started

```bash
# Install dependencies
pnpm install

# Start Remotion Studio (preview in browser)
pnpm studio

# Render full video
pnpm render

# Render individual scenes
pnpm render:intro
pnpm render:tradeShowcase
pnpm render:privateShowcase
```

## Output

Rendered videos are saved to `out/`:
- `lumina-showcase.mp4` - Full video
- Individual scene renders available via `render:*` scripts

## Tech Stack

- [Remotion](https://remotion.dev) - React-based video creation
- Tailwind CSS v4
- TypeScript

## Screenshots

Screenshots in `public/` are captured from the live Lumina Engine dApp and animated with callouts in the showcase scenes.
