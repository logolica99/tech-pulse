---
title: "Anthropic says its internal Model 7 crossed its automated AI R&D threshold"
date: "2026-12-11"
published: "2026-12-11T09:20:00-08:00"
summary: "Two updates to Anthropic's August Risk Report say an unreleased model sped up its AI progress about 2.17 times, raising its rating of automated AI R&D risk from low to uncertain."
tags:
  - AI
  - Anthropic
  - AI Safety
  - Model 7
category: AI
sources:
  - title: "Anthropic: Updating the alignment and AI R&D risk assessments from our August Risk Report"
    url: "https://www.anthropic.com/news/risk-report-updates"
  - title: "Anthropic: AI R&D Risk Update, December 2026 (PDF)"
    url: "https://assets.claude.com/5138206ba4bff1f425c849a6198b806a4d962ad5.pdf"
draft: false
---

This is an update to our November 30 story, [Anthropic delays its next model's pretraining to January](/posts/2026-11-30-anthropic-delays-pretraining-14-day-rsi-wait). On December 10, Anthropic published the evidence behind that delay: two updates to its August 2026 Risk Report, both about an unreleased internal model it calls "Model 7".

## What is new

- **A policy threshold was crossed.** The AI R&D Risk Update says Model 7 crosses the Responsible Scaling Policy threshold for "Automated R&D in key domains". Anthropic says this does not mean its models can fully automate AI research. The threshold was met on its second test, a "dramatic acceleration" in how fast capabilities improve.
- **The size of the speed-up.** Anthropic's central estimate is that the slope of its internal capability index rose 2.17 times around October 2025, from about 15 points a year to about 33. The 95% confidence interval runs from 1.74x to 2.67x, so its lower end falls below the 2x line, which the report acknowledges.
- **Risk ratings changed.** Catastrophic risk from automated AI R&D moves from "low" to "uncertain". Anthropic says it can no longer confidently call that risk low, but that "medium" or "high" would overstate it. Misalignment risk stays "low", but higher than in August. Anthropic says no incident triggered the change; Model 7 is simply much more capable, which makes the assessment harder.
- **Models are starting to ship their own improvements.** Anthropic says it has not reached the point where models build their successors from scratch, but it has seen some cases where a model developed an improvement on its own, from start to finish, that was good enough to use in production.

## What Anthropic is doing

The January pretraining delay and the experimental 14-day wait before using new frontier models for capabilities research both stand. Smaller R&D, experimental runs and post-training continue. The report says Anthropic has moved dozens of technical staff to alignment, security and monitoring work and is now moving more than 100 more. It also says Anthropic now requires highly restricted computing clusters for training and running its most capable models, to make model weights harder to steal.

Model 7 is internal only. Anthropic says it plans to publish its next full Risk Report in the coming months.
