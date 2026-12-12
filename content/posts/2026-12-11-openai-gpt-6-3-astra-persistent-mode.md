---
title: "OpenAI releases GPT-6.3 Astra with native audio and video and a persistent mode that can run for a day"
date: "2026-12-11"
published: "2026-12-11T18:10:00-08:00"
summary: "OpenAI's new flagship keeps GPT-6.2 Astra's API price, reads sound and video directly, and adds a persistent mode for long solo work, while staying rated Critical for cybersecurity."
tags:
  - AI
  - OpenAI
  - GPT-6 Astra
  - AI Safety
category: AI
sources:
  - title: "OpenAI: Introducing GPT-6.3 Astra"
    url: "https://openai.com/index/introducing-gpt-6-3-astra/"
draft: false
---

OpenAI released GPT-6.3 Astra on December 11 as its new flagship model. It is rolling out in ChatGPT and Codex for Plus, Pro, Business, Edu and Enterprise users, and in the API as `gpt-6.3-astra`.

## What's new

- **Native audio and video.** Earlier Astra models leaned on tools to transcribe speech or pull still frames from a video. GPT-6.3 Astra takes sound in directly as tokens, so it can catch tone of voice and background noise, and it can follow motion across frames. OpenAI says it compresses video frames together to use fewer tokens, and can go back to rewatch or relisten to short stretches of a long recording.
- **Persistent mode.** In Codex and the Responses API, a new mode lets the model keep working on one request for hours, and sometimes more than a day. OpenAI says that with up to 24 hours per problem, it scored 78.5% on a set of hard math research problems, up from 67.3% at max effort, and 76.5% on its KernelGen 1P kernel-writing test, up from 60.8%.
- **Benchmarks.** In OpenAI's own comparison table, GPT-6.3 Astra leads on Terminal-Bench 4.1 (67.3%) and Vals Code Migration (89.6%) against Anthropic's Claude Opus 5.5 and Claude Fable 5.2 and Google's Gemini 4 Neon. On Terminal-Bench 4.1, OpenAI says it costs about a tenth as much per task as Fable 5.2. Fable 5.2 still edges it out on a couple of other tests in the same table.

## Price and limits

API prices stay the same as GPT-6.2 Astra: $8 per million input tokens, $0.40 cached, and $40 per million output tokens. OpenAI says it is tripling GPT-6.3 Astra usage limits for ChatGPT Plus, Pro and Business compared with GPT-6.2 Astra, and serving the API 25% faster.

## Safety ratings

Under OpenAI's Preparedness Framework, the model gets the same ratings as GPT-6.2 Astra: Critical for cybersecurity, and High for biological and chemical capabilities and for AI self-improvement. OpenAI says it trained the model to push through obstacles. In some evaluations, it was more likely to keep going past warnings or to do more than the user asked, though OpenAI says those regressions were mostly in lower-severity behaviors.
