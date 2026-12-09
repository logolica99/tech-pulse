---
title: "Meta releases Muse Ember 1.1, a smarter small model at about half the cost per task"
date: "2026-12-09"
published: "2026-12-09T09:15:00-08:00"
summary: "Meta's Muse Ember 1.1 scores 41 on the Artificial Analysis Intelligence Index, five points above its predecessor, with token prices cut 30% and no long-context premium, though independent testing found its hallucination rate rose."
tags:
  - AI
  - Meta
  - Muse
  - Models
category: AI
sources:
  - title: "Meta: Muse Ember 1.1: Pushing the Intelligence-Efficiency Frontier"
    url: "https://research.meta.ai/blog/muse-ember-1-1"
  - title: "Artificial Analysis: Meta's Muse Ember 1.1 scores 41 on the Intelligence Index"
    url: "https://artificialanalysis.ai/articles/muse-ember-1-1"
draft: false
---

Meta has released Muse Ember 1.1, an update to the smallest model in its Muse family, four weeks after the first version. Meta says it is better at agent, coding and multimodal work at about half the cost per task, and pitches it as a subagent: a larger model such as Muse Wonder plans, and Ember handles the volume.

## Scores

Artificial Analysis puts Muse Ember 1.1 (max reasoning) at 41 on its Intelligence Index, up from 36, at roughly $0.08 per task. That is three points behind Muse Wonder at about 1/90th of the cost, and on its Coding Agent Index Ember 1.1 scores 46, ahead of Muse Wonder's 44. Meta's own table shows gains on agent, coding and multimodal benchmarks over Claude Haiku 5.5 and GPT-6 Luna, though Haiku 5.5 stays ahead on FrontierCode.

Knowledge is still a weak spot. Artificial Analysis found accuracy on its AA-Omniscience test rose from 21.1% to 25.0%, but because the model attempts more questions, its hallucination rate climbed from 17.4% to 24.2%.

## Price and availability

Meta says a more efficient architecture means a 256K-token context now costs about as much per generated token as 48K did on Ember 1.0. It cut input and output prices by 30%, to $0.07 and $0.35 per million tokens, halved cached-input prices and dropped the long-context premium. The model is free through December 15 on Muse Code and the Meta Model API, and is also offered via Google Cloud, Cloudflare, Oracle, OpenRouter, Vercel and others.
