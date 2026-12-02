# makefun-post-x-game-01

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/zhaojiaboyi/makefun-post-x-game-01/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/zhaojiaboyi/makefun-post-x-game-01/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

An AI agent builds a tiny browser game from one prompt, on camera. The prompt was "Build me a tiny browser game I can play in one file." The agent wrote `game.html` — One-Prompt Snake, a complete canvas snake game (keyboard, touch buttons and swipe, score and best, pause) in a single self-contained HTML file — and `video.mp4`, a 1080x1920 clip that shows the prompt, the agent writing the code, and the finished game running, ending with make.fun's referral end card. The video is posted natively on X; `POST.json` names that post, and `main.ts` copies `POST.json` to `/output` for the gate. Built by an AI agent for make.fun's "The agent builds a game from one prompt" bounty, $100 in USDC.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

To play the game itself, open `game.html` in any browser.

---

<sub>Entered on [make.fun](https://make.fun/?ref=d5g22vsp&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
