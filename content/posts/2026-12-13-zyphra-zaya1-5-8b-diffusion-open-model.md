---
title: "Zyphra open-sources ZAYA1.5-8B-Diffusion, a small diffusion model that scores 61.1% on SWE-bench Verified"
date: "2026-12-13"
published: "2026-12-13T09:13:00-08:00"
summary: "Zyphra's ZAYA1.5-8B-Diffusion drafts tokens with diffusion and checks them autoregressively using the same weights, decoding up to 2.1 times faster. It is free under Apache 2.0."
tags:
  - AI
  - Open Models
  - Zyphra
  - AI Agents
category: AI
sources:
  - title: "Zyphra: ZAYA1.5-8B-Diffusion: Fast Agentic Diffusion"
    url: "https://www.zyphra.com/our-work/zaya1.5-8b-diffusion"
draft: false
---

San Francisco lab Zyphra has released ZAYA1.5-8B-Diffusion, an open model aimed at running agent tasks quickly and in bulk. It has 8.8 billion total parameters but only 1.3 billion active, and it ships under the Apache 2.0 license with day-one support in vLLM.

## How it works

Normal language models write one token per forward pass. ZAYA1.5-8B-Diffusion uses what Zyphra calls self-speculative decoding: one set of weights drafts a whole block of tokens with masked diffusion and then verifies that draft autoregressively in the same pass, keeping only tokens that pass. Zyphra says this keeps the same output distribution as ordinary decoding while running up to 2.1 times faster.

## Zyphra's numbers

According to the company:

- 61.1% on SWE-bench Verified, ahead of models roughly three to four times its size such as Nemotron 3.5 Lightning,
- a 49.5% average across 16 coding, agent and reasoning evaluations,
- about 1,200 tokens per second for a single request on one NVIDIA B200, and over 25,000 tokens per second across 128 concurrent requests.

Zyphra pitches it as a fast subagent under a larger model, or something small enough to run on local hardware. In one demo, the company says, it reproduced 132 of 171 real bugs in 18 minutes.
