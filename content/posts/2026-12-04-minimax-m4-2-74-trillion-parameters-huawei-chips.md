---
title: "MiniMax launches M4, a 2.74-trillion-parameter model tuned to run on Chinese chips"
date: "2026-12-04"
published: "2026-12-04T09:13:00-08:00"
summary: "Chinese lab MiniMax unveiled M4, a multimodal model with 2.74 trillion parameters and a 1M-token context, built to make the most of Huawei and other domestic chips with less high-bandwidth memory."
tags:
  - AI
  - Models
  - China
  - MiniMax
  - Huawei
category: AI
sources:
  - title: "MiniMax: MiniMax M4"
    url: "https://www.minimax.io/blog/m4"
  - title: "DailyAI Briefing, Dec. 4"
    url: "https://dailyai.com/2026/12/dailyai-briefing-ai-models-can-spot-safety-tests-plus-4-more/"
draft: false
---

Shanghai-based MiniMax has introduced **M4**, which it calls the most capable model it has trained.

## The numbers

- 2.74 trillion total parameters, with 66 billion active per token.
- Natively multimodal, with a 1-million-token context window.
- MiniMax says it is at the frontier of Chinese and open-source models on coding, domain knowledge, chip design, finance, design work and computer use.
- It spent the equivalent of about 20% of its pretraining compute on reinforcement learning.

## Built around a memory shortage

MiniMax says the scarcity of high-bandwidth memory (HBM) in China shaped the design. All 68 attention layers use a new sparse attention method, MSA2, that cuts the per-token KV cache by four times compared with the previous version. A companion system, MFlashKV, moves most of that cache onto SSDs during decoding and keeps only the most-used blocks in HBM.

The company says that lets M4 run well on Huawei's 950DT and T-Head's Zhenwu M890 systems. It claims that at 100 tokens per second, M4 on the 950DT delivers three times the throughput of Kimi K3.1 on Nvidia's GB300, even though the Huawei hardware has half the HBM and a fraction of the compute. That comparison relies on third-party benchmark data for Kimi.

## Weights

DailyAI reports MiniMax plans to release the weights after a new safety check, and that its shares closed up 19% on Thursday.
