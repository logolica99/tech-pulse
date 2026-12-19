---
title: "Anthropic to block LLM pretraining research on its next Claude Opus model"
date: "2026-12-19"
published: "2026-12-19T09:15:00-08:00"
summary: "Anthropic says its next Claude Opus model will visibly block LLM pretraining research and that post-Fable 5.2 training changes are curbing AI R&D capability gains."
tags:
  - AI
  - Anthropic
  - Claude
  - AI Safety
category: AI
sources:
  - title: "Anthropic — Expanding our safeguards on AI research"
    url: "https://www.anthropic.com/news/expanding-safeguards-ai-research"
draft: false
---

Anthropic announced on December 18 that it is expanding restrictions on using Claude for frontier AI research, including blocking large language model (LLM) pretraining research starting with its next Opus release.

## What is changing

In a post by co-founder and Responsible Scaling Officer Sam McCandlish, Anthropic outlined two measures aimed at keeping publicly released models from advancing substantially beyond Claude Opus 5.5 on LLM research and development:

- **Visible pretraining blocks:** Starting with the next Opus model, requests involving LLM pretraining—the first stage of building large language models—will be blocked. Users will see when a block triggers and can continue that work on an earlier Claude model.
- **Training-time limits:** Since launching Claude Fable 5.2, Anthropic has also modified how it trains public releases to slow how quickly new models improve at LLM R&D. Unlike runtime filters, those changes limit what the model knows rather than intercepting specific prompts.

Anthropic noted that general coding and machine-learning work outside LLMs—such as financial models, recommendation systems, or fraud-prevention tools—are not targeted, though false positives on adjacent LLM training work may occur. Its internal research models do not carry these limits.

## Why Anthropic is targeting "compute multipliers"

McCandlish argued that while physical AI chips can be controlled through export rules and specialized fabs, algorithmic breakthroughs—or "compute multipliers" that let labs train equally capable models with far fewer chips—spread rapidly once discovered. Because frontier models can now uncover algorithmic improvements in hours that previously took human researchers more than a year, Anthropic said it does not want public Claude releases helping build unsafeguarded models, accelerating an uncontrolled intelligence explosion, or helping authoritarian governments close the capability gap.

Anthropic also acknowledged an earlier misstep from June, when it briefly deployed a safeguard that weakened responses without notifying users before switching to a visible fallback.
