---
title: "Google releases Gemini Decision 2, a faster model that scores options instead of writing text"
date: "2026-12-16"
published: "2026-12-16T09:22:00-08:00"
summary: "Google DeepMind's Gemini Decision 2 returns probability scores for yes/no, multiple-choice and rubric questions over text, images, audio, video or PDFs in one step, ties for first on Artificial Analysis' Decision Index and keeps its $0.10 per million input token price."
tags:
  - AI
  - Google
  - Google DeepMind
  - Gemini
  - Decision Models
category: AI
sources:
  - title: "Gemini Decision 2: A frontier decision model (Google blog)"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/"
  - title: "Decisions API overview (Google Cloud documentation)"
    url: "https://docs.cloud.google.com/gemini/platform/models/capabilities/decisions"
draft: false
---

Google DeepMind has released Gemini Decision 2, the second version of its "decision model," available now through the Gemini Decisions API in Google AI Studio and in public preview for business customers.

A decision model does not write an answer word by word. It takes an input, such as a contract, a call recording or a video, plus a fixed set of questions, and returns probability scores for each option in a single pass. Developers can ask hundreds of yes/no, multiple-choice or rubric-scoring questions about one input at once, which makes it useful for classification, routing and checks inside AI agents.

## What changed

- **Accuracy.** Google says the model ties for the top spot on the Artificial Analysis Decision Index with a score of 79, up 13 points from the first version, with the biggest gains in multi-step reasoning, rubric scoring, multilingual tasks and long inputs of up to 256,000 tokens.
- **Speed.** End-to-end API latency drops to 120 to 170 milliseconds, according to Google.
- **Price.** Unchanged at $0.10 per million input tokens and nothing for output. Shared input is billed once per request regardless of how many questions are asked.

Google says that since the Decisions API launched in November, teams have scored more than 30 billion decisions through it. Inside Google, YouTube uses it to score content quality signals for recommendations, and Google Shopping uses it to favor reliable, fairly priced offers.

The release came the same day Nvidia shipped its own open decision model, [Nemotron 3.5 Decision](/posts/2026-12-15-nvidia-nemotron-3-5-decision-open-model).
