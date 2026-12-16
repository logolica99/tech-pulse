---
title: "Google launches Lyria 4, a music model that plans a whole song and lets you edit single sections"
date: "2026-12-15"
published: "2026-12-15T18:29:00-08:00"
summary: "Google DeepMind's Lyria 4 maps out a timestamped song plan before generating audio, builds tracks of up to five minutes around your own recordings, and can rewrite one section, swap a single instrument or translate lyrics."
tags:
  - AI
  - Google
  - Google DeepMind
  - Generative Music
  - Lyria
category: AI
sources:
  - title: "Lyria 4: Evolving music generation into co-production (Google)"
    url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/"
  - title: "Google launches Lyria 4, an AI music model that plans a song before producing any audio (SiliconANGLE)"
    url: "https://siliconangle.com/2026/12/15/google-launches-lyria-4-an-ai-music-model-that-plans-a-song-before-producing-any-audio/"
draft: false
---

Google released **Lyria 4**, its newest music-generation model, on December 15. Google pitches it as a studio collaborator rather than a one-shot generator: instead of re-rolling a whole track when one part is wrong, you can change just that part.

## What's new

- **A song plan first.** Before producing audio, Lyria 4 lays out a timestamped outline of sections (intro, verse, chorus, bridge, outro) with tempo, instruments, transitions, style and lyrics. Tracks can run from 45 seconds to five minutes, rendered at 48 kHz.
- **Your audio as the starting point.** You can upload a drum beat, guitar loop, synth line, vocal take or hummed melody and have the model build an arrangement around it. Which uploads are allowed varies by product and region; the Gemini API takes instrumental uploads only for now.
- **Targeted editing.** You can rework a chosen window of a track, rewrite one section's lyrics, swap or re-orchestrate individual instrument stems by prompt, or move a whole song into a new genre while keeping the melody and vocals.
- **Lyric translation** across languages including English, Spanish, French, Italian, Portuguese and Japanese, keeping the singer's timbre and phrasing.

SiliconANGLE notes that Lyria 3 launched in February with 30-second clips, and that the Gemini API charges 10 cents per song, with each edit billed separately.

## Where it's available

Lyria 4 is rolling out in Google Flow Music, the Gemini API and Google AI Studio, as an early preview in the Gemini app for eligible Google AI Ultra subscribers, in YouTube Shorts' Dream Track, and in private preview for Gemini for business.

## Training and safeguards

Google says Lyria 4 was trained on material that Google and YouTube have the right to use under their terms of service, partner agreements and applicable law. Every generated or edited track carries an inaudible SynthID watermark, and outputs are filtered against existing content. SiliconANGLE points out that Google is still being sued by independent musicians who say Lyria 3 was trained on YouTube recordings without permission.

Google lists remaining weak spots: tiny edits inside a busy mix, fine mixing tweaks, complex time-signature changes and lyric pronunciation in some languages.
