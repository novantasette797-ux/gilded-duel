# The Gilded Duel

[![Contest](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![Rank](https://make.fun/badge/best-card-game-20261218-0000/novantasette797-ux/gilded-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard)
[![Reward](https://make.fun/badge/best-card-game-20261218-0000/novantasette797-ux/gilded-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

Open game/index.html directly in a desktop browser. No installation or connection is required.

Click a card or press 1–5. Each play spends one spark and passes the turn. Space passes and trades the leftmost card for a fresh draw. M toggles audio.

## At the bench

Race Master Orso through a sunlit goldsmith’s atelier. Fill the three slots with a Tool, a Gem and a Pattern to finish a piece. Its three powers add to your score, then the bench clears. Playing a duplicate suit replaces the card already there. Hover over a card to preview the result.

- Masterstroke fills the first open slot with power 7.
- Sabotage transfers up to 3 points from your opponent.
- Polish doubles your next power or theft. Consecutive uses stack.

You both draw from one pile. Finish three pieces first to win immediately. If the last draw comes first, the higher score wins. Equal scores at deck end give a draw.

## Capture and build

Use `window.__shot("title")`, `"duel"`, `"clash"` or `"victory"` as the scene argument. Read `window.gameState.phase` and `window.gameState.scores` for the phase and points in player, rival order. The play and rematch buttons use `#play-btn` and `#rematch-btn`. Hand buttons use `.card`.

Place three or four PNG or JPEG captures in screenshots/ with the cover first alphabetically. Keep each at or below 262144 bytes. With Node 24, run `MAKEFUN_OUTPUT_DIR="$PWD/.work/output" node main.ts` from the repository root to copy the game and captures and generate dossier.json. Use a fresh output directory.
