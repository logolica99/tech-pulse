---
title: "Nvidia releases Nemotron-Labs Cascade-3, an open 30B coding model with 3B active parameters"
date: "2026-12-19"
published: "2026-12-19T18:17:00-08:00"
summary: "Nvidia released Nemotron-Labs Cascade-3, an open-weight 30B Mixture-of-Experts model with 3B active parameters trained on nearly 1 million agentic coding environments."
tags:
  - AI
  - Nvidia
  - Open Weights
  - Coding
  - AI Agents
category: AI
sources:
  - title: "Nemotron-Labs Cascade-3 — Nvidia Research"
    url: "https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/"
  - title: "NVIDIA's Cascade-3 Beats Larger Coding Agents With Only 3B Active Parameters — AlphaSignal"
    url: "https://alphasignal.ai/model/nvidia-s-cascade-3-beats-larger-coding-agents-with-only-3b-active-parameters"
draft: false
---

Nvidia's Nemotron Labs team has released **Nemotron-Labs Cascade-3**, an open-weight 30-billion-parameter Mixture-of-Experts (MoE) model that activates roughly 3 billion parameters per token and targets local and single-GPU coding agents.

## Architecture and training scale

Cascade-3 uses a 52-layer hybrid architecture combining 23 Mamba state-space layers, 23 MoE layers, and 6 attention layers, with 128 routed experts (6 active per token plus 1 shared expert), a hidden size of 2,688, and a maximum context window of 1,048,576 tokens.

According to Nvidia, the team built nearly **1 million agentic environments and tasks** covering software engineering, terminal use, front-end coding, cybersecurity, and 3D creation. Building on its earlier Nemotron-Cascade and Cascade-2 models, Cascade-3 was post-trained using Cascade RL and multi-domain on-policy distillation (MOPD).

## Benchmarks and deployment

Per the model card details summarized by AlphaSignal, Nvidia reports scores of **75.7 on SWE-Bench Verified**, **85.3 on Terminal Bench 2.1**, and **74.5 on CyberGym**, positioning it against larger open-weight coding models.

Cascade-3 is released under the **OpenMDW 1.1** license, which permits commercial use, and ships with support for vLLM, SGLang, mini-swe-agent, Claude Code, OpenCode, and OpenHands. Nvidia lists single-GPU serving on an H100 or H200 (the BF16 weights require about 60 GB before KV cache and runtime overhead), and says a technical report and training data release will follow.
