---
title: "Ai2 releases MolmoWeb 2, open web agents trained with reinforcement learning on live sites"
date: "2026-12-02"
published: "2026-12-02T18:16:00-08:00"
summary: "Ai2's MolmoWeb 2 family of visual web agents comes with open weights and training data in three sizes, and its 27B model edges past Claude Opus 4.6 on the Odysseys browsing benchmark."
tags:
  - AI
  - Ai2
  - Open Weights
  - AI Agents
category: AI
sources:
  - title: "Ai2: Introducing MolmoWeb 2"
    url: "https://allenai.org/blog/molmoweb2"
draft: false
---

The Allen Institute for AI (Ai2) has released MolmoWeb 2, a family of visual web agents that use websites the way people do: they look at the page and click, type and scroll.

## Open models and data

Ai2 is publishing model weights and training data for three sizes, from a 4B model up to 27B. The agents are built on Qwen3.5, a multimodal model. Developers can use them as they are or adapt them to their own sites and workflows.

## How it was trained

After two rounds of supervised training, Ai2 used reinforcement learning on live websites. The agent tried tasks itself, and a model judge scored whether each one was finished. Ai2 says this, plus harder training examples and safety training, made the agents much better at long, multi-step browsing jobs.

## Results

In Ai2's evaluations, MolmoWeb 2 27B fully completed 46.0% of complex tasks on the Odysseys benchmark, ahead of the 44.5% reported for Claude Opus 4.6. It also refused 95.5% of harmful requests on WebTailBench-Refusals. Ai2 says it beats earlier web agents that have open training recipes.
