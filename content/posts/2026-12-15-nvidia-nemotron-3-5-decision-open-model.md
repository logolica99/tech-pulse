---
title: "Nvidia releases Nemotron 3.5 Decision, an open 8B model that makes agents' quick yes/no calls"
date: "2026-12-15"
published: "2026-12-15T09:33:00-08:00"
summary: "Nvidia's first decision model returns a probability for each option instead of writing text, so AI agents can route requests, screen actions for security risk and judge retrieved passages faster and more cheaply."
tags:
  - AI
  - Nvidia
  - Nemotron
  - Open Models
  - AI Agents
category: AI
sources:
  - title: "NVIDIA Nemotron 3.5 Decision Brings Fast, Accurate Decisions to AI Agents (NVIDIA Technical Blog)"
    url: "https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/"
draft: false
---

Nvidia has released **Nemotron 3.5 Decision**, an open, customizable **8-billion-parameter** model built for the many small choices an AI agent makes at each step: which tool to use, whether an action is safe, whether a retrieved passage is relevant, or whether to escalate to a bigger model or a person.

## How it works

Instead of writing an answer, the model takes three inputs (the evidence, a question, and a set of options) and returns a **probability for every option** in one pass. Options can be a pick from a list, a yes or no, or a score on a rubric. Apps can use those probabilities to send low-confidence cases to a larger model or a human.

## Speed

Nvidia says it is the fastest model between 5 and 10 billion parameters on the Decision Index leaderboard on Hugging Face, at about **18 milliseconds per decision** on one RTX PRO 6000 GPU. It also sits on the speed-accuracy frontier in EXO Labs' independent local.ai benchmark on DGX Spark.

Nvidia notes that decision models are a new but fast-growing category: they made up more than 20% of requests on OpenRouter between mid-September and late October 2026.

## Availability

Weights are on Hugging Face in NVFP4 and BF16. The model is also hosted on OpenRouter and available through Amazon SageMaker JumpStart, Google Cloud, Microsoft Foundry and GPU clouds such as Baseten, Crusoe, DeepInfra and Lambda, with open post-training recipes for fine-tuning.
