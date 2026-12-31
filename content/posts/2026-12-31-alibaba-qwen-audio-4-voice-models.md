---
title: "Alibaba releases Qwen-Audio-4, a full-duplex voice model plus new speech recognition and TTS"
date: "2026-12-31"
published: "2026-12-31T09:22:00-08:00"
summary: "Alibaba's Qwen team launched three hosted Qwen-Audio-4 models for live conversation, speech recognition in 153 languages and text-to-speech in 138 languages, with the TTS model leading Artificial Analysis boards."
tags:
  - AI
  - Alibaba
  - Qwen
  - Voice AI
  - China
category: AI
sources:
  - title: "MarkTechPost: Alibaba Qwen Releases Qwen-Audio-4 Live, ASR and TTS Voice Models"
    url: "https://www.marktechpost.com/2026/12/31/qwen-audio-4-live-asr-tts/"
draft: false
---

Alibaba's Qwen team released Qwen-Audio-4 on December 30, a family of three speech models available through Alibaba's hosted API. Unlike some earlier Qwen releases, no downloadable weights were found.

## The three models

- **Qwen-Audio-4-Live** is full-duplex: it listens and talks at the same time and uses context, tone and pauses to judge when to reply. A fast foreground model handles simple requests, while harder tasks are handed to a background reasoning model so the conversation can continue. Users can add details, change a task or cancel it mid-way.
- **Qwen-Audio-4-ASR** transcribes 153 languages, with speaker labels and the option to use visual context.
- **Qwen-Audio-4-TTS** generates speech in 138 languages and 24 dialects, with voice identity and speaking style controlled separately.

## How it scores

The strongest independent evidence is for TTS. On Artificial Analysis's blind-vote leaderboards, it scored 1,370 Elo on the Provider Voice board, a near tie with its predecessor at 1,366, and 1,274 on the voice-cloning board, ahead of MOSS-TTS-2.0-Pro-Preview (1,245) and Eleven v4 (1,159).

The other claims come from Alibaba itself: first place on five of six full-duplex benchmark metrics for Live, and a 42.2% lower average error rate for ASR across 16 major languages compared with its previous generation.

## Price

An active Live session costs $0.039 per minute internationally, with a standby mode at half that rate. MarkTechPost lists OpenAI's GPT-Live-1.2 at $0.05 and Google's Gemini Live Duplex 1 at $0.09 per active minute.
