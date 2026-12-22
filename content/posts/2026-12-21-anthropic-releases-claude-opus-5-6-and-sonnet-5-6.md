---
title: "Anthropic launches Claude Opus 5.6 and Sonnet 5.6 with 3D Builds and tighter safeguards"
date: "2026-12-21"
published: "2026-12-21T18:18:00-08:00"
summary: "Anthropic made Claude Opus 5.6 and Sonnet 5.6 generally available at unchanged API prices, adding CAD-ready 3D Build artifacts, always-on thinking for Sonnet, and expanded safety restrictions."
tags:
  - AI
  - Anthropic
  - Claude
  - Models
  - AI Safety
category: AI
sources:
  - title: "Claude Opus 5.6 and Claude Sonnet 5.6 — Claude Changelog"
    url: "https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6"
  - title: "Claude Platform Release Notes — Anthropic"
    url: "https://docs.anthropic.com/en/release-notes/overview.md"
  - title: "Anthropic releases new Sonnet and Opus models with enhanced 3D skills — TechCrunch"
    url: "https://techcrunch.com/2026/12/21/anthropic-releases-new-sonnet-and-opus-models-with-enhanced-3d-skills/"
draft: false
---

Anthropic has officially released Claude Opus 5.6 (`claude-opus-5-6`) and Claude Sonnet 5.6 (`claude-sonnet-5-6`), updating its flagship and everyday model tiers three months after the 5.5 lineup arrived in September. Following Anthropic's [earlier preview of new pretraining safeguards for its next Opus release](/posts/2026-12-19-anthropic-blocks-llm-pretraining-research-next-opus), both models are now live across the Claude apps, Claude Code, the Claude Platform API, Amazon Bedrock, Google Cloud, and Microsoft Foundry.

## Capabilities and 3D Builds

Anthropic positions Opus 5.6 for long-running agentic coding and complex professional work—such as auditing large codebases or tracing outages to their root cause—while Sonnet 5.6 targets high-volume everyday coding, bug fixes, and enterprise tasks. Both models bring stronger visual reasoning for charts, diagrams, engineering drawings, and video, alongside a new artifact format called **3D Builds** that lets Claude generate editable 3D models ready to export to standalone CAD tools or home 3D printers. In prerelease testing highlighted by Anthropic, Unity Technologies used Opus 5.6 to assemble a real-time 3D model of its Montreal office.

## Pricing, API changes, and safeguards

Token pricing is unchanged from the 5.5 generation: Opus 5.6 costs $4 per million input tokens and $20 per million output tokens, while Sonnet 5.6 costs $2 input and $10 output. Developers migrating from 5.5 face several behavioral changes, however:

- **Always-on thinking in Sonnet 5.6:** Extended thinking cannot be turned off on Sonnet 5.6, and its default effort level is now `medium` rather than `high`.
- **Streaming and schema changes:** On both models, thinking summaries are delivered after reasoning completes rather than streamed live, and structured outputs no longer guarantee a strict schema match.
- **Data retention and safeguards:** Opus 5.6 requires 30-day data retention unless an enterprise customer qualifies for Zero Data Retention (ZDR). Both models also ship with tightened safeguards covering cybersecurity, biology, cryptography research, and LLM pretraining.
