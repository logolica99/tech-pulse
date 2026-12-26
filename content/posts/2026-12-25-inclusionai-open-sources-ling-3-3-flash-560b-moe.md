---
title: "InclusionAI open-sources Ling-3.3-flash, a 560B multimodal MoE model with 1M context"
date: "2026-12-25"
published: "2026-12-25T18:17:00-08:00"
summary: "InclusionAI released open weights for Ling-3.3-flash, a native multimodal mixture-of-experts model with 560B total parameters, 25B active per token, and a 1 million-token context window."
tags:
  - AI
  - Open Weights
  - Models
  - Multimodal
  - InclusionAI
category: AI
sources:
  - title: "inclusionAI/Ling-3.3-flash model card — Hugging Face"
    url: "https://huggingface.co/inclusionAI/Ling-3.3-flash"
  - title: "inclusionAI/Ling-3.3-flash deployment recipe — vLLM Recipes"
    url: "https://recipes.vllm.ai/inclusionAI/Ling-3.3-flash"
  - title: "Ling 3.3 Flash: Intelligence, Performance & Price Analysis — Artificial Analysis"
    url: "https://artificialanalysis.ai/models/ling-3-3-flash"
draft: false
---

InclusionAI has released open weights for Ling-3.3-flash, a native multimodal mixture-of-experts (MoE) model featuring 560 billion total parameters, 25 billion active parameters per token, and a 1 million-token context window. The model accepts text, image, and video inputs natively.

According to InclusionAI's model card on Hugging Face, Ling-3.3-flash maintains the same parameter footprint as its predecessor, Ling-3.2-flash, while posting substantial gains across reasoning, document analysis, and factual reliability benchmarks. On the Artificial Analysis Intelligence Index v5.1.1, the model scores 41—an 11-point jump over Ling-3.2-flash's score of 30—placing it second among 19 evaluated open-weight models on Artificial Analysis's leaderboard.

## Benchmark improvements

InclusionAI reports notable jumps in scientific reasoning and multi-step automation:

- **Terminal-Bench-Science 0.1:** rose from 19.1% to 39.0%
- **HLE Diamond:** rose from 18.5 to 37.1
- **AutomationBench-AA:** climbed from 64.4 to 78.7
- **GDP.pdf:** met all task requirements on 38.0% of tasks, up from 24.8% for Ling-3.2-flash
- **AA-Omniscience:** cut the hallucination rate by 40% (from 34.7% down to 20.8%) while lifting accuracy from 31.8% to 34.0%

## Inference and deployment support

Day-one serving support is available through vLLM. According to the vLLM Recipes documentation, Ling-3.3-flash uses compressed sparse attention, block-FP8 (E4M3) weights with 128x128 block scaling (weighing roughly 680 GB in FP8, with vision modules kept in BF16), and optional DSpark speculative decoding. It has been verified on NVIDIA H200 clusters and supports 4-way tensor parallelism on 4x B300 nodes or 8-way tensor and expert parallelism on 8-GPU NVIDIA and AMD MI300-series nodes.
