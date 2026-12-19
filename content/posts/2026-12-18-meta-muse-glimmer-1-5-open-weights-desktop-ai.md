---
title: "Meta releases Muse Glimmer 1.5, an Apache 2.0 30B model built for local coding agents"
date: "2026-12-18"
published: "2026-12-18T18:22:00-08:00"
summary: "Meta's new 30B dense multimodal model adds video input, a 1-million-token context window, and top-in-class agentic coding scores under 40B parameters."
tags:
  - AI
  - Meta
  - Open Weights
  - Coding
category: AI
sources:
  - title: "Muse Glimmer documentation — Meta"
    url: "https://dev.meta.ai/docs/muse-glimmer.md"
  - title: "Muse Glimmer 1.5 is the highest scoring open weights model under 40B parameters — Artificial Analysis"
    url: "https://artificialanalysis.ai/articles/meta-muse-glimmer-1-5"
  - title: "Foundation Friday: Google, OpenAI and Meta release new AI models — SiliconANGLE"
    url: "https://siliconangle.com/2026/12/18/foundation-friday-google-openai-and-meta-release-new-ai-models/"
draft: false
---

Meta has released **Muse Glimmer 1.5**, a 30-billion-parameter dense multimodal model under the Apache 2.0 license designed to run agentic and coding workloads on local hardware.

Distilled from Meta's larger Muse Wonder model, version 1.5 keeps the 52-layer hybrid decoder architecture of Muse Glimmer 1.0—mixing sliding-window attention with 13 full-attention layers to limit key-value cache growth—while introducing new weights, an updated vision encoder, and support for video alongside text and images. The context window expands to 1,048,576 tokens, and the model adopts the Muse Spark Open chat format with named reasoning effort levels and parallel tool calling.

## Built for local inference

To make the model practical on consumer PCs and workstations, Meta shipped BF16, GGUF, and quantization-aware NVFP4 and packed INT4 checkpoints on Hugging Face, each paired with a lightweight **DFlash2** draft model for speculative decoding. Meta also open-sourced `muse-inference`, an inference engine aimed at getting more throughput out of consumer GPUs. Meta is not hosting Muse Glimmer 1.5 on its own API at launch, leaving hosted access to third-party providers.

## Strong coding gains, narrower world knowledge

Independent testing by Artificial Analysis gave Muse Glimmer 1.5 a score of **31** on its Intelligence Index v5.1—the highest among open-weights models under 40 billion parameters, seven points ahead of Qwen4 35B A3B (24), and ahead of much larger open models such as MiMo-V2.6-Pro (27) and Mistral Large 4 (24).

The biggest leap over Muse Glimmer 1.0 is in agentic coding: Terminal-Bench 4.1 jumped from 0.5% to 34.8%, FrontierCode-AA 2.0 climbed from 1.3% to 26.2%, and AA-Briefcase rose from 487 to 1545 Elo. Broad factual recall remains a trade-off, with AA-Omniscience accuracy dipping from 28% to 21%, though the model now declines to answer 51% of uncertain questions—cutting its hallucination rate from 84% to 34%.
