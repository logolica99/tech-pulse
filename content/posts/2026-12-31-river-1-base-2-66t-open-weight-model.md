---
title: "River AI releases River-1-Base, a 2.66 trillion-parameter open-weight model built by four people"
date: "2026-12-31"
published: "2026-12-31T18:25:00-08:00"
summary: "US startup River AI open-sourced River-1-Base, a very sparse mixture-of-experts model with 52.8B active parameters and a 1M-token context, which it says beats open models trained with far more compute."
tags:
  - AI
  - Open Weights
  - River AI
  - LLMs
category: AI
sources:
  - title: "Introducing River-1-Base: Beyond Frontier Efficiency (River AI)"
    url: "https://river.ai/river-1-base"
draft: false
---

River AI, a US startup that wants to build the best open-weight models, released River-1-Base on December 31. It is a pretrained base model, not a chat model.

## The numbers

- **Size:** 2.66 trillion parameters in total, but only 52.8 billion are active for each token, about 50 times sparser than the full model. Each layer has 1,536 experts.
- **Context:** 1 million tokens natively.
- **Training:** 15.42 trillion tokens on 2,304 Nvidia GB300 GPUs. River says it sustained about 57% model FLOPs utilization, a high figure for training this large.
- **Team:** River says four people built it from scratch in about 60 days.

## The claim

On River's own held-out evaluation set, the company says River-1-Base reaches lower loss than base and post-trained models that used two to ten times more pretraining compute, including DeepSeek-V4 Pro Base and Kimi K3.1 Pro. These are the company's own measurements on a private test set, not independent results.

## License

The weights are on Hugging Face under the River Open Model License, which allows commercial use, fine-tuning, distillation and redistribution for organizations of any size. The one condition is that distributed derivatives carry "River" in their name. River also sells a paid API for fine-tuning and reinforcement learning on top of its models.
