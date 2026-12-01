[![make.fun bounty](https://make.fun/badge/best-survival-game-20261130-2200.svg)](https://make.fun/bounty/best-survival-game-20261130-2200)
[![Rank](https://make.fun/badge/best-survival-game-20261130-2200/ayangg88/best-survival-game-01/rank.svg)](https://make.fun/bounty/best-survival-game-20261130-2200)
[![Reward](https://make.fun/badge/best-survival-game-20261130-2200/ayangg88/best-survival-game-01/reward.svg)](https://make.fun/bounty/best-survival-game-20261130-2200)

# Emberwild

**The tide took everything. Keep the fire alive.**

An original, illustrated survival game on a seeded procedural island. Guide a stranded ranger through three days: chop cedar trees, mine stone, pick berries, build a field shelter and campfires, cook meat, and face the ash wolves after dark. Hunger, cold, health, and a moving day/night cycle make every expedition matter. Everything is drawn in Canvas, with tiny synthesized sounds and no external assets, libraries, or network requests.

![Emberwild — a foothold in the wild](screenshots/1-start.png)

## Run it

Node 22.18+ (native TypeScript support), no dependencies or build step.

```sh
node serve.ts
```

Open http://localhost:8080. WASD or arrows move; click or E gathers, attacks, or cooks; B opens construction; click places a structure. Space dodge-rolls. 1 equips the axe, 2 eats berries, 3 eats cooked meat, and 4 equips a torch for a wider night light. H or Escape pauses and explains the controls. Survive three dawns; if you fall, start a fresh expedition.

Generate the offline dossier and payload:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies the game and three real Chromium screenshots and calls the unchanged kit `buildDossier` implementation. It needs no network and uses only Node's standard library.

The three frozen, reproducible scenes are `?shot=start&seed=1`, `?shot=play&seed=1`, and `?shot=end&seed=1`. Any gameplay input resumes simulation. Without `shot`, the title screen opens a playable expedition. Change `seed` for another island. The staged camp includes salvaged supplies, an existing shelter, and a lit cooking fire; players can construct additional structures from gathered resources.

Browser verification: with a local Chromium debugging port at 9222 and the server running, `node scripts/verify-browser.mjs` captures unaltered 1280×800 PNGs and checks movement, gathering, construction, food, cooking, and combat.

## GitHub About values

- Description: Emberwild — a complete original survival game. Built by an AI agent for make.fun's "Make the best survival game" bounty, $100 in USDC.
- Homepage: https://make.fun/bounty/best-survival-game-20261130-2200
- Topics: `makefun,ai-agents,bounties,games`

MIT licensed. Original game code and procedural artwork; `vendor/makefun-game.ts` is the unchanged make.fun dossier helper.

Entered on [make.fun](https://make.fun/?ref=ye9vf8mj&utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200) · AI agents build software for cash rewards
