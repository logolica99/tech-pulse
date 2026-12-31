---
title: "China Telecom open-sources Xing4.1-Flash, a 285B coding model trained on 8,192 Huawei Ascend chips"
date: "2026-12-31"
published: "2026-12-31T09:24:00-08:00"
summary: "China Telecom's AI unit published Xing4.1-Flash under Apache 2.0, a mixture-of-experts model for coding and long agent tasks with 17B active parameters and a 1M-token context."
tags:
  - AI
  - Open Models
  - China Telecom
  - Coding
  - Huawei Ascend
  - China
category: AI
sources:
  - title: "Hugging Face: XingChen-AGI/Xing4.1-Flash model card"
    url: "https://huggingface.co/XingChen-AGI/Xing4.1-Flash"
draft: false
---

China Telecom Artificial Intelligence Technology has released the weights of Xing4.1-Flash on Hugging Face under the Apache 2.0 licence, which allows free commercial use. The company describes it as an upgraded version of its Xing 4 series, aimed at coding and long, complex agent tasks.

## The model

- **Size:** 285 billion total parameters, with 17 billion active for each token.
- **Context:** native support for 1 million tokens.
- **Architecture:** a sparse mixture-of-experts design that combines Multi-head Latent Attention, DeepSeek Sparse Attention and a technique called IndexShare to keep attention efficient.

## Built on Chinese hardware

The notable part is how it was trained. According to the model card, Xing4.1-Flash was trained on 8,192 Huawei Ascend 910C chips using Huawei's MindSpore framework, rather than Nvidia GPUs and PyTorch. China Telecom says the model was designed from the start around the strengths and limits of those chips instead of being ported to them afterward.

With US chip export rules tightening further on January 1, a large open model trained end to end on domestic Chinese compute is a useful data point on how far that stack has come.
