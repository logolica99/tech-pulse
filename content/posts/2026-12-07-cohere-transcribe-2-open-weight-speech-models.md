---
title: "Cohere releases Transcribe 2 and Transcribe 2 Nano, open-weight speech recognition models"
date: "2026-12-07"
published: "2026-12-07T09:14:00-08:00"
summary: "Cohere's new 2B-parameter Transcribe 2 and 450M Nano models add word timestamps, language detection and clean transcripts across 14 languages, under the Apache 2.0 license."
tags:
  - Models
  - Speech Recognition
  - Cohere
  - Open Weights
category: AI
sources:
  - title: "Announcing Cohere Transcribe 2 and Transcribe 2 Nano (Cohere docs)"
    url: "https://docs.cohere.com/changelog/transcribe-2"
  - title: "CohereLabs/cohere-transcribe-2.0 (Hugging Face)"
    url: "https://huggingface.co/CohereLabs/cohere-transcribe-2.0"
draft: false
---

Cohere has released two open-weight automatic speech recognition models, Transcribe 2 and Transcribe 2 Nano, both under the Apache 2.0 license.

## The models

Transcribe 2 has 2 billion parameters and Nano has 450 million. Both cover 14 languages, including English, major European languages, Mandarin, Japanese, Korean, Vietnamese and Arabic. Cohere says Transcribe 2 makes 30% fewer English errors than its earlier Cohere Transcribe model and has the lowest word error rate of any open-weight model it tested. Nano is a quarter of the size of the original model while also scoring better on English, which Cohere pitches for laptops, phones and edge devices.

## New features

- Word-level timestamps without a separate aligner
- Automatic language detection
- A choice of verbatim transcripts or clean ones with filler words and repetitions removed
- Higher throughput: Cohere claims more than 8,700 times real time for Transcribe 2 and over 20,000 times for Nano

Cohere also says both models beat its dedicated Arabic model on an Arabic ASR leaderboard. The weights are on Hugging Face and run with Transformers and vLLM, and the models are available through Cohere's API with free, rate-limited access.
