---
title: "WorldEngine releases WEDex benchmark testing frontier AI models on two dexterous robot hands"
date: "2026-12-25"
published: "2026-12-25T18:15:00-08:00"
summary: "WorldEngine evaluated seven frontier AI models across 4,305 real-world trials controlling a bimanual ten-fingered robot, with the top model succeeding in 45.2% of trials."
tags:
  - Robotics
  - AI
  - Benchmarks
  - Embodied AI
  - WorldEngine
category: Robotics
sources:
  - title: "WEDex: Can Frontier Models Control Two Dexterous Hands in the Real World? — arXiv (2612.40532)"
    url: "https://arxiv.org/abs/2612.40532"
  - title: "Dexterity at Dawn: The Middle Game of Intelligence — WorldEngine"
    url: "https://worldengine.ai/wedex/analysis/"
draft: false
---

WorldEngine has released **WEDex**, an open real-world benchmark designed to measure how well frontier AI models can control a bimanual robot equipped with two five-fingered hands without task-specific training or demonstrations.

Using a standardized harness (`github.com/worldEngineDev/WEDex-Harness`), each model receives three camera views, a text state report, and the results of its previous turn, then responds with up to six tool calls to locate objects in 3D, move the arms, or shape the hands while the harness enforces collision and joint-limit checks. The researchers evaluated seven frontier models—each at its provider's high reasoning setting—across 33 everyday tasks and 4,305 human-judged trials, budgeting up to 40 minutes per run.

## High ceilings, low reliability

With the full tool harness, the top-performing model, **GPT-6.3 Astra**, succeeded in 45.2% of trials, while the lowest-scoring model achieved 4.8%. Individual runs showed flashes of dexterity—one model tied a knot and another served bread with kitchen tongs—yet across 70 attempts, no model managed to plug a cable all the way into a power strip.

Consistency remained a major bottleneck:

- **Repeatability:** GPT-6.3 Astra solved 22 of the 33 tasks at least once, but completed only 5 tasks across all ten repeated trials.
- **Common failure modes:** More than 40% of full-harness trials failed to complete a single rubric step, and trials that progressed further most often stalled when one held object had to interact precisely with another, such as inserting a key into a lock.
- **Self-assessment:** When declaring a task finished, Claude Opus 5.5 was wrong in 14 of 33 cases, compared with error rates of 3% for Gemini 4 Neon and 5% for GPT-6.3 Astra.

## Tooling and reasoning trade-offs

Ablation studies on 19 core tasks showed that removing depth perception did not reduce success rates, whereas removing camera calibration as well cut success by 10.8 percentage points, and removing the library of preset hand postures lowered average success by 6.8 points (though not for the top model). In 1,045 additional trials testing lower versus higher reasoning budgets on three models, two models spent most of their allotted time waiting for responses at their highest reasoning settings and succeeded less often as a result.
