---
title: "Dexmal open-sources DM1-Flash, a 5B robot foundation model that runs on one RTX 4090"
date: "2026-12-28"
published: "2026-12-28T09:22:00-08:00"
summary: "Chinese embodied-AI company Dexmal released DM1-Flash under Apache 2.0, a 5-billion-parameter model that combines reasoning and dexterous manipulation and that the company says succeeds on 62.92% of 178 real-robot tasks zero-shot."
tags:
  - Dexmal
  - DM1-Flash
  - Open Weights
  - Embodied AI
  - China
category: Robotics
sources:
  - title: "Let's Data Science: Dexmal Open-Sources DM1-Flash, a 5B Robot Foundation Model"
    url: "https://letsdatascience.com/news/dexmal-open-sources-dm1-flash-a-5b-robot-foundation-model-4685bf5a"
  - title: "GitHub: dexmal/opendm"
    url: "https://github.com/dexmal/opendm"
draft: false
---

Dexmal, a Chinese embodied-AI company, has released DM1-Flash, a robot foundation model with 5 billion parameters, as open weights under the Apache 2.0 license. Code and guides sit in the company's OpenDM repository on GitHub.

## What it does

According to the model card, DM1-Flash puts reasoning and dexterous manipulation into a single policy. It learns from demonstrations paired with the reasoning behind each action, and can read text in a scene, plan multistep tasks and correct mistakes using visual feedback.

It has two modes: a Thinking mode that writes out its reasoning, and a faster Non-Thinking mode that outputs actions directly. A shared action representation is meant to let it move between robot types without retraining; the release ships with nine robot profiles, including Franka, ALOHA and SO-101 arms. The model is small enough to run on a single RTX 4090.

## The numbers

Dexmal reports a 62.92% zero-shot success rate across 178 real-robot tasks. That figure comes from the company's own evaluation and has not been independently reproduced.
