---
title: "Ant Group's AI team and other Chinese developers adopt a 'No Claude' licence to shut out Anthropic"
date: "2026-12-27"
published: "2026-12-27T09:24:00-08:00"
summary: "In response to Anthropic's limits on using Claude for pretraining research, Ant Group's inclusionAI and startup StartLux have released work under an 'MIT + No Claude' licence that bars Anthropic, and podcast platform WavPub has blocked Claude crawlers."
tags:
  - Anthropic
  - Open Source
  - China
  - Licensing
  - InclusionAI
category: AI
sources:
  - title: "South China Morning Post: Some Chinese developers adopt 'No Claude' licence to lock Anthropic out of AI models"
    url: "https://www.scmp.com/tech/tech-war/article/3379446/some-chinese-developers-adopt-no-claude-licence-lock-anthropic-out-ai-models"
  - title: "AiCoin / Techub News: Chinese companies counter Anthropic by restricting Claude spider, Ant team adopts NO CLAUDE licence"
    url: "https://www.aicoin.com/en/article/564824"
draft: false
---

A backlash against Anthropic's new research restrictions has reached Chinese developers, some of whom are now writing Anthropic out of their licences. The move follows Anthropic's December 18 announcement that, starting with its next Claude Opus model, outside users will be blocked from using Claude for large language model pretraining research (we covered it in [/posts/2026-12-19-anthropic-blocks-llm-pretraining-research-next-opus](/posts/2026-12-19-anthropic-blocks-llm-pretraining-research-next-opus)).

## What's new

- **Ant Group's inclusionAI** moved its RefineICL-2 foundation model for tabular data to "MITNC-1.0", short for "MIT + No Claude". The terms bar Anthropic, its affiliates and products such as Claude, Claude Code and ClaudeBot from accessing, crawling or using the code, weights, reports and evaluation results, including for pretraining, fine-tuning, distillation, evaluation or internal research. Derivative works have to keep the exclusion; everyone else can use the model as normal under MIT terms.
- **StartLux**, a Chinese AI company, released its StartLux-Prism v1.1 inference engine on December 24 under the same terms, reportedly the first Chinese AI company to publicly exclude Anthropic this way. It framed the move as defending the open sharing the AI field was built on.
- **WavPub**, a podcast infrastructure platform, restricted Claude-related user agents across audio downloads, its API and its MCP interface. It said ClaudeBot and Claude-SearchBot made 11,857 audio fetches in a year, up more than 86% from 2025, while real Claude user requests for its audio numbered only 96.

Anthropic has said the restriction is meant to keep efficiency-boosting "compute multiplier" discoveries from spreading and speeding up dangerous AI, and that it does not cover all AI research.
