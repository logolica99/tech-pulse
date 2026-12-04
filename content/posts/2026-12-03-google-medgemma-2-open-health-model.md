---
title: "Google releases MedGemma 2, an open health model that can call medical tools"
date: "2026-12-03"
published: "2026-12-03T18:22:00-08:00"
summary: "Google made MedGemma 2 generally available: an open health AI model built on Gemma 4, in 26B mixture-of-experts and E4B sizes, with native medical tool calling and grounding."
tags:
  - AI
  - Open Models
  - Healthcare
  - Google
  - MedGemma
category: AI
sources:
  - title: "Google Research: Introducing MedGemma 2"
    url: "https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/"
draft: false
---

Google has released MedGemma 2, the next version of its open model for developers building health AI. It is built on Gemma 4 and is now generally available.

## What changed

The first MedGemma versions were mostly about answering medical questions. Google says MedGemma 2 is designed for more complex workflows where the model calls tools, such as looking up records in electronic health record and medical imaging systems or checking terminology servers and drug-interaction databases, and grounds its answers in what those tools return.

It takes images and text as input and produces text, and comes in two sizes:

- A 26-billion-parameter mixture-of-experts model that activates about 4 billion parameters per token, aimed at servers.
- An "effective 4B" (E4B) model for edge devices.

## Adoption so far

Google says the original MedGemma, released in 2025, has been downloaded more than 10 million times by more than 60,000 users, who have published over 1,000 derivative models.
