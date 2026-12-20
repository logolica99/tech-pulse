---
title: "Prime Intellect releases INTELLECT-4, a 284B open-weight model built for long-horizon agents"
date: "2026-12-20"
published: "2026-12-20T09:16:00-08:00"
summary: "Post-trained from DeepSeek-V4-Flash with 13B active parameters and a 1M-token context window, INTELLECT-4 ships with open weights and its full RL stack."
tags:
  - AI
  - Open Weights
  - AI Agents
  - Prime Intellect
category: AI
sources:
  - title: "INTELLECT-4 — Prime Intellect"
    url: "https://www.primeintellect.ai/blog/intellect-4"
draft: false
---

Prime Intellect has released INTELLECT-4, an open-weight 284-billion-parameter Mixture-of-Experts model with 13 billion active parameters per token and a 1-million-token context window. Built from the DeepSeek-V4-Flash base model, INTELLECT-4 was post-trained end to end by Prime Intellect—covering synthetic data generation, supervised fine-tuning, asynchronous reinforcement learning, and evaluation—on its Model Factory stack.

Unlike standard chat models retrofitted with tool calling, INTELLECT-4 was trained natively as a recursive language model (RLM) co-designed for Prime Agent, Prime Intellect's harness for multi-agent and long-running tasks. Inside that harness, the model writes Python in a persistent execution kernel, invokes tools directly from code, delegates subtasks to sub-agents, and compacts its own context so it can keep operating past the nominal context limit.

On Prime Intellect's benchmark suite, INTELLECT-4 outperforms DeepSeek-V4-Flash-0731 across most agentic coding and workflow evaluations, posting 58.0 on DeepSWE 1.1 (versus 54.4 for DeepSeek-V4-Flash-0731), 2.35 on SWE-sweep (versus 0.47), 16.5 on ProgramBench (versus 6.5), and 74.5 on AutomationBench v1.0.6 (versus 65.3), while trailing slightly on Terminal-Bench 2.1 (81.0 versus 82.7). Prime Intellect published the model weights on Hugging Face alongside the open-source training and evaluation tools used to build it—including `prime-rl`, `verifiers`, and Prime Agent.
