---
title: "Thinking Machines releases Inkling 2 Mini Base, an open base model for alignment research"
date: "2026-12-12"
published: "2026-12-12T09:23:00-08:00"
summary: "Mira Murati's Thinking Machines Lab released open weights for Inkling 2 Mini Base, the 26.4B-parameter pretrained checkpoint behind Inkling 2 Mini, to help researchers study how post-training shapes model character."
tags:
  - Thinking Machines
  - Open Models
  - AI Safety
  - Models
category: AI
sources:
  - title: "Inkling 2 Mini Base (Thinking Machines Lab)"
    url: "https://thinkingmachines.ai/news/inkling-2-mini-base/"
  - title: "Thinking Machines Releases Inkling 2 Mini Base, a 26.4B Open Base Model (MarkTechPost)"
    url: "https://www.marktechpost.com/2026/12/11/thinking-machines-inkling-2-mini-base/"
draft: false
---

Thinking Machines Lab released Inkling 2 Mini Base on December 11: the raw pretrained checkpoint that its Inkling 2 Mini assistant was later post-trained from. The weights are open and available on Hugging Face and on the lab's Tinker platform.

## Why ship a base model

A base model has not been through instruction tuning or reinforcement learning, so it doesn't act like a chatbot. It simply continues text. Asked "What is the capital of France?", it might write a quiz or a list of more questions instead of answering.

Thinking Machines says that makes it a cleaner object for research into how post-training gives models their personas and behavior. Fine-tuning a finished assistant inherits that assistant's character, while a base model lets researchers build custom characters, test SFT and RL recipes, and explore what the model learned in pretraining alone.

## The model

According to MarkTechPost's write-up of the release:

- 26.4 billion total parameters in a looped mixture-of-experts design; the middle 12 of 24 layers run three times with shared weights, for about 5.4 billion active parameters per token.
- Takes text and images, outputs text, with a 512K-token training window.
- About a 20 GB checkpoint, tested on a single Nvidia DGX Spark, with 32 GB or more of GPU memory recommended.
- Released under Apache 2.0; two-thirds of the experts were pruned after pretraining and the lost capacity was distilled back in from a larger internal model.
