---
title: "Alibaba releases Qwen4-35B-A3B, an open multimodal model with a 1M-token context"
date: "2026-12-04"
published: "2026-12-04T09:12:00-08:00"
summary: "Alibaba's Qwen team has put out Qwen4-35B-A3B under Apache-2.0: a mixture-of-experts model with about 3.8B active parameters that reads text, images and video and handles a million tokens."
tags:
  - AI
  - Models
  - Open Source
  - Alibaba
  - Qwen
category: AI
sources:
  - title: "Hugging Face: Welcome Qwen 4"
    url: "https://huggingface.co/blog/qwen4"
draft: false
---

Alibaba's Qwen team has released **Qwen4-35B-A3B**, the first production model in its Qwen 4 line and an open one, licensed under Apache-2.0. It follows the closed Qwen4-Max flagship covered on [Nov. 17](/posts/2026-11-17-alibaba-qwen4-max).

## What it is

- A natively multimodal mixture-of-experts model: about 35B main parameters, of which roughly 3.8B are active per token, plus about 20.5B per-layer n-gram embedding parameters (around 56B in total).
- 256 routed experts, with text, image and video inputs and text output.
- A native context window of 1 million tokens.
- Adjustable reasoning effort, from "off" up to "xhigh".

## How it gets that long context

The text decoder repeats a four-layer block ten times. Three layers in each block use Gated DeltaNet, which keeps a fixed-size memory as it reads. The fourth uses a new Qwen Sparse Attention layer that can look back at individual tokens anywhere in the context, using a small indexer to pick which groups of tokens to read.

## Where you can run it

Hugging Face says it worked with the Qwen team on day-one support in transformers, llama.cpp, vLLM, SGLang, MLX and its own inference services. Checkpoints come in BF16, FP8 and quantized GGUF formats, which is aimed at running the model on local hardware.
