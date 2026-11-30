---
title: "China Telecom releases Xing4.1-Preview, a 285B open model trained entirely on Huawei Ascend chips"
date: "2026-11-29"
published: "2026-11-29T18:30:00-08:00"
summary: "China Telecom's Xingchen AGI Lab pre-trained the 285-billion-parameter mixture-of-experts model on 8,192 Huawei Ascend 910C chips with MindSpore and published the weights, one of the largest Chinese open models trained only on domestic hardware."
tags:
  - AI
  - China Telecom
  - Huawei
  - Open Models
category: AI
sources:
  - title: "Hugging Face: XingChen-AGI/Xing4.1-Preview"
    url: "https://huggingface.co/XingChen-AGI/Xing4.1-Preview"
  - title: "SCMP: China Telecom trains AI model on Huawei chips as US tightens export curbs"
    url: "https://www.scmp.com/tech/tech-war/article/3376194/china-telecom-trains-ai-model-huawei-chips-us-tightens-export-curbs"
draft: false
---

China Telecom has released Xing4.1-Preview, an open-weight model it says was trained entirely on Huawei hardware. The state-owned carrier's Xingchen AGI Lab pre-trained it on a cluster of 8,192 Ascend 910C processors using Huawei's MindSpore framework.

## The model

According to the Hugging Face model card, Xing4.1-Preview is a sparse mixture-of-experts model with 285 billion total parameters and 17 billion active per token. It is the latest in the Xing series, formerly called TeleChat, and is aimed at agentic coding and long, multi-step agent tasks, with a native 1 million token context.

It borrows Multi-head Latent Attention and DeepSeek Sparse Attention from DeepSeek V3.2. The team says it chose DSA over hybrid linear attention because DSA relies mostly on matrix multiplication, which suits the Ascend 910C's strong matrix units and weaker vector compute. The card describes the architecture as co-designed for that chip rather than ported to it.

The native weights are in MindSpore format. China Telecom also publishes converted PyTorch safetensors that work with Transformers, SGLang and vLLM.

## Why it matters

The South China Morning Post calls it one of the largest Chinese open-weight models trained fully on Huawei chips so far. It arrives as Washington tightens access to US AI chips, and shows a large state company running a full frontier-style pre-training job on a domestic cluster of thousands of accelerators.
