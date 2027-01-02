---
title: "Arcee releases Neo-Flash-Base and Neo-Lite-Base, two large open-weight base models"
date: "2027-01-01"
published: "2027-01-01T18:12:00-08:00"
summary: "Arcee AI published open weights for Neo-Flash-Base, a 426B-parameter mixture-of-experts model that runs its middle layers three times, and Neo-Lite-Base, a 206B model with a 512K context window."
tags:
  - AI
  - Open Weights
  - Arcee
  - LLMs
category: AI
sources:
  - title: "Hugging Face: arcee-ai/Neo-Flash-Base"
    url: "https://huggingface.co/arcee-ai/Neo-Flash-Base"
  - title: "Hugging Face: arcee-ai/Neo-Lite-Base"
    url: "https://huggingface.co/arcee-ai/Neo-Lite-Base"
  - title: "Arcee AI blog"
    url: "https://www.arcee.ai/blog"
draft: false
---

Arcee AI opened the new year by releasing the first two models of Arcee Neo, its second generation of pretrained language models. Both are base models: they complete text and are meant for fine-tuning, and they have not been instruction-tuned for chat. Arcee says post-trained Neo models will follow soon, along with a technical report.

## Neo-Flash-Base: a looped mixture of experts

Neo-Flash-Base has 426 billion parameters in a sparse mixture-of-experts design with 576 routed experts per layer. Its unusual feature is layer looping. Each token goes through the first 12 of its 48 layers once, the middle 24 layers three times with shared weights, and the last 12 once, giving an effective depth of 96 layers. A learned gate blends each pass's input and output.

One pass activates about 7 billion parameters per token; counting the extra loops, about 13 billion weight activations are used per token. Arcee says it trained the model on 15 trillion tokens at 64K context, then 3 trillion tokens of mid-training at 512K context, and switched looping on for the last 7.5 trillion tokens. About 40% of pretraining tokens were code.

## Neo-Lite-Base: smaller and cheaper to run

Neo-Lite-Base has 206 billion parameters but activates only about 4 billion per token. It doubles the number of routed experts per layer from the 256 in Arcee's earlier Trinity Large to 512, while still picking four per token. Arcee says it was trained on 65 trillion tokens, with synthetic data used to expand the corpus. Both models support a 512K-token context window.

The full-precision Neo-Flash-Base download is about 852 GB, and Arcee says it tested loading it on four Nvidia GB300 GPUs.
