---
title: "Amazon releases Ergo, its first open-weight model, a 1.1-trillion-parameter agent model tuned for Trainium3"
date: "2026-12-01"
published: "2026-12-01T18:15:00-08:00"
summary: "Amazon's first in-house open-weight model, Ergo, has 1.1 trillion parameters and is built for long-running agent and coding tasks. AWS pitches it as a way for companies to keep their prompts and data private."
tags:
  - Amazon
  - AWS
  - Open Weights
  - AI Agents
category: AI
sources:
  - title: "TechCrunch: Amazon releases its first open-weight model, Ergo, to protect enterprise 'exhaust'"
    url: "https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/"
draft: false
---

Amazon announced Ergo on Tuesday. It is the first open-weight AI model Amazon has built itself, with 1.1 trillion parameters. It is designed for long-horizon work such as AI agents and coding.

Because the weights are open, companies can download Ergo and run it on their own infrastructure or serve it with common open-source tools such as vLLM and SGLang. But it was designed alongside Amazon's own chips, and that is where its speed claims come from. On Amazon Bedrock running on Trainium3, AWS says Ergo produces more than 400 output tokens per second. A "turbo mode" reaches about 2,200 tokens per second, according to AWS chips vice president Ron Diamant.

## Why Amazon built it

AWS is pitching Ergo as a US-made model that lets companies keep their prompts and data, which it calls "context exhaust," away from outside model makers. It also says Ergo can be a cheaper or faster choice than the proprietary models it already hosts, such as Anthropic's Claude and OpenAI's GPT. Diamant said Amazon's own engineers use Claude for some jobs and switch to Ergo when time or cost per task matters most.

The model took about six months to build. Diamant said the work began after Peter DeSantis took over a group that combined Amazon's AGI, chip and quantum teams. Model and chip engineers were then required to work in each other's offices once a week. They found that common model shapes were a poor fit for the hardware, so Ergo was designed with Amazon's chips in mind from the start.

Ergo is already tuned for coding, and companies can train it further for other long tasks.
