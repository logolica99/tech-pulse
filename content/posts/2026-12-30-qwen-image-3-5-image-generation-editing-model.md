---
title: "Alibaba releases Qwen-Image-3.5, an image model that holds up over 100 rounds of edits"
date: "2026-12-30"
published: "2026-12-30T18:10:00-08:00"
summary: "Alibaba's Qwen team launched Qwen-Image-3.5 for image generation and editing, with up to 10 reference images per request, native transparent PNG-style output, text in dozens of languages and per-image API pricing from $0.012."
tags:
  - AI
  - Alibaba
  - Qwen
  - Generative AI
  - Models
category: AI
sources:
  - title: "Alibaba Cloud Model Studio: qwen-image-3.5 documentation"
    url: "https://help.aliyun.com/en/model-studio/qwen-image-3-5"
  - title: "Qwen on X: Today we are releasing Qwen-Image-3.5"
    url: "https://x.com/Alibaba_Qwen/status/2138184689110405281"
draft: false
---

Alibaba's Qwen team has released Qwen-Image-3.5, a single model for generating and editing images. It handles text-to-image, image-to-image and multi-turn editing, and it is available through Alibaba Cloud Model Studio.

## What's new

- **Long editing sessions.** Qwen says the model keeps images consistent at the pixel level across more than 100 rounds of edits.
- **Many references at once.** A single request can combine up to 10 reference images for people, products, backgrounds and styles. Users can point at what to change with region selection, masks or brush marks.
- **Transparent output.** It can produce four-channel RGBA images with an alpha channel, so logos, product shots, icons and sprite sheets come out with transparent backgrounds and need no cleanup.
- **Text in many languages.** It renders text natively in dozens of languages, aimed at marketing images for different markets.

Alibaba's documentation says the model is faster than its predecessor and uses a new "agentic" architecture to improve its knowledge of the real world.

## Price

Qwen lists input at $0.008 per image. Output costs $0.012 per image at 1K resolution and $0.024 at 2K.
