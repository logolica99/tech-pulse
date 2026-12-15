---
title: "DeepSeek's new V4.1-Flash build was trained on both Huawei Ascend and Nvidia chips"
date: "2026-12-14"
published: "2026-12-14T18:28:00-08:00"
summary: "DeepSeek released open-weight V4.1-Flash-1214 under the MIT licence, saying it was trained on Huawei's Ascend 950DT and Nvidia GPUs, with faster parallel tool calls and better computer use."
tags:
  - AI
  - DeepSeek
  - Huawei
  - Open Weights
  - China
category: AI
sources:
  - title: "DeepSeek trains its newest model on Huawei Ascend and Nvidia chips (The Next Web)"
    url: "https://thenextweb.com/news/deepseek-huawei-nvidia-chips-v4-1-flash-1214"
  - title: "DeepSeek reveals new AI model trained on both Huawei and Nvidia chips (South China Morning Post)"
    url: "https://www.scmp.com/tech/big-tech/article/3378051/deepseek-reveals-new-ai-model-trained-both-huawei-and-nvidia-chips"
draft: false
---

DeepSeek has released **DeepSeek-V4.1-Flash-1214**, an updated build of its V4.1-Flash model, with weights free to download under the MIT licence. In its API change log, the Chinese lab says the model was trained on **Huawei's Ascend 950DT** chips as well as **Nvidia GPUs**.

DeepSeek did not say which Nvidia chips it used, how it obtained them, or how training was split between the two. US rules bar Nvidia from selling its most advanced chips into China. The new build replaces the October version, V4.1-Flash-1017, on DeepSeek's website, app and API at the same price.

## What changed

This is a post-training upgrade rather than a new base model. According to DeepSeek, as reported by The Next Web:

- The model now runs several tool calls at once instead of one after another, cutting the time agent tasks take.
- It is much better at computer use, and can work in the background inside agent tools such as Claude Code, Codex and DeepSeek's own.
- It is stronger at writing GPU kernels and designing frameworks. One of DeepSeek's two internal tests for this only measures kernels written for the Ascend 950DT.

DeepSeek's model card lists a Terminal-Bench 4.1 score of 61.1, up from 39.2 for the October build. These are DeepSeek's own numbers and have not been independently checked; the company says the model still trails the leading proprietary systems.

## Self-improvement goal

The South China Morning Post reports that DeepSeek also said, for the first time, that it is working toward recursive self-improvement, meaning AI that helps build better versions of itself. "Building towards recursive self-improvement," DeepSeek wrote on X.

The release landed just before the G20 summit in Miami, where Donald Trump and Xi Jinping are due to meet.
