---
title: "Amazon's Chronos-3 forecasting model can be steered with plain-language context"
date: "2026-12-04"
published: "2026-12-04T18:21:00-08:00"
summary: "Amazon released Chronos-3, a time-series foundation model in five sizes that takes text context such as holidays or policy changes, which Amazon says cuts forecast error by about 30% on its text benchmark."
tags:
  - AI
  - Amazon
  - Models
  - Forecasting
category: AI
sources:
  - title: "Amazon Science: Introducing Chronos-3: Steering forecasts with natural language"
    url: "https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language"
draft: false
---

Amazon has released Chronos-3, the next version of its time-series foundation model, used for forecasting things like demand or electricity load without training a model for each task.

## What's new

The headline feature is "forecast steering": users can add context in natural language, such as an upcoming Easter holiday's effect on power demand, instead of hand-building numeric covariates. Chronos-3 uses a text encoder for this, with an LLM translating domain-specific information into a restricted vocabulary the model understands. On the fev-text benchmark, Amazon says adding text context cuts forecast error by about 30% on average.

A new aggregation layer can also forecast totals, maximums or minimums over any number of time steps.

## Benchmarks and sizes

Chronos-3 comes in five sizes: Tiny, Mini, Small, Base and Large. According to Amazon, the Large model ranks first on the fev-bench, GIFT-Eval and TIME benchmarks, the Base model beats Chronos-2 on 90% of tasks, and even Tiny outperforms Chronos-2. These are Amazon's own results.

Amazon says models in the Chronos family have been downloaded more than 1.3 billion times from Hugging Face.
