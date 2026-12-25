---
title: "NVIDIA releases Nemotron-Labs Dory2.0 4B, an open looped language model"
date: "2026-12-25"
published: "2026-12-25T09:17:00-08:00"
summary: "NVIDIA's open-weight Dory2.0 4B reuses a shared block of layers up to four times per token, jumping from 47.1 to 65.5 on SWE-bench Verified without adding parameters."
tags:
  - AI
  - Nvidia
  - Open Weights
  - Models
category: AI
sources:
  - title: "Dory2.0 4B: A Looped Language Model That Teaches Itself (NVIDIA Nemotron)"
    url: "https://research.nvidia.com/labs/nemotron/dory2.0/"
  - title: "SingularityByte: Dory2.0 4B looped model analysis"
    url: "https://singularitybyte.com/models/nvidia-nemotron-labs-dory2-0-4b-looped-model.html"
draft: false
---

NVIDIA's Nemotron research group has released Nemotron-Labs Dory2.0 4B, an open-weight language model that scales test-time compute by looping a shared block of layers up to four times per generated token. Because each loop reuses the same weights, a single checkpoint can be tuned per request across different compute budgets without adding parameters.

## How the looped architecture works

Rather than relying solely on longer chain-of-thought traces, Dory2.0 refines each token's hidden state across one to four passes through a shared 24-layer block before predicting the next token. The hybrid architecture pairs attention layers with Gated DeltaProduct (GDP) layers, which mix tokens through a fixed-size state whose memory footprint does not grow with context length. The model supports contexts up to 256K tokens and uses last-loop KV caching so attention KV memory stays at its one-loop size regardless of loop count.

NVIDIA also introduced "depth distillation," allowing the model to learn from its deeper multi-loop self—raising its one-loop 13-benchmark average from 38.5 to 43.3—and self-speculative decoding, which drafts tokens at one loop and verifies them at four for up to 1.78x faster decoding without a separate draft model.

## Benchmark gains and deployment caveats

According to NVIDIA's evaluation across 13 benchmarks, increasing from one loop to four lifts AIME25 from 74.8 to 94.6 and SWE-bench Verified from 47.1 to 65.5, while the overall average rises from 43.3 to 58.6 (with most of the jump happening at two loops, reaching 55.0). Extra loops also cut output length: Dory2.0 generates 34% fewer output tokens at two loops and 44% fewer at four loops compared with one loop, making two loops cheaper per solved task than one loop on 10 of 13 benchmarks.

The weights are released under the OpenMDW 1.1 license in BF16, NVFP4, and GGUF formats. However, independent coverage notes that stock inference runtimes do not yet support the looped architecture out of the box—running it currently requires NVIDIA's fork branches of llama.cpp or vLLM, while tools such as Ollama and LM Studio cannot load it yet.
