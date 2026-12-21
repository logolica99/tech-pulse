---
title: "Researchers flag blind spots in OpenAI's proposal to use perplexity as an AI speed limit"
date: "2026-12-21"
published: "2026-12-21T09:10:00-08:00"
summary: "Independent researchers at METR, Aether, and Redwood Research say OpenAI's plan to pace frontier AI using pre-training perplexity misses major capability gains driven by post-training and inference-time compute."
tags:
  - AI
  - AI Safety
  - OpenAI
  - AI Policy
category: AI
sources:
  - title: "TechCrunch — OpenAI thinks 'perplexity' could help put a speed limit on AI. Researchers see some blind spots"
    url: "https://techcrunch.com/2026/12/21/openai-thinks-perplexity-could-help-put-a-speed-limit-on-ai-researchers-see-some-blind-spots/"
draft: false
---

External AI safety researchers are pointing out significant blind spots in OpenAI chief scientist Jakub Pachocki's [proposal to use pre-training perplexity thresholds to pace frontier AI development](/posts/2026-11-30-openai-limits-superintelligence-perplexity-thresholds), TechCrunch reported on December 21.

## The post-training blind spot

Perplexity—measured as pre-training loss—tracks how accurately a base model predicts the next token in text before reinforcement learning and reasoning tuning begin. According to a preliminary analysis by evaluation group METR, the base models behind GPT-4o and o1 finished pre-training with essentially the same log-perplexity score (about 0.904), even though o1 was dramatically stronger at math and coding thanks to post-training and spending more compute at inference time.

A separate analysis by Aether researcher Vladimir Ivanov examined 19 open-weight reasoning models released over 18 months and estimated that even with pre-training loss held constant, capabilities still improved at 52% of the overall frontier pace. Anthropic co-founder Jared Kaplan also warned that capping pre-training perplexity could simply push labs to pour more compute into reinforcement learning.

## Hard to compare across labs

Researchers at Redwood Research and Aether noted two further hurdles for regulators: it is difficult to predict which dangerous capabilities will emerge at a given threshold such as 0.7, and because labs measure loss on proprietary datasets using different units, one company's perplexity score does not directly translate to another's. Still, policy experts told TechCrunch that the newly disclosed charts gave outsiders a rare look at how far internal, unreleased models at OpenAI and Anthropic sit ahead of public releases.
