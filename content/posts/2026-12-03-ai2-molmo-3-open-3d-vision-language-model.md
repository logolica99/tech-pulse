---
title: "Ai2 releases Molmo 3, an open vision-language model that understands 3D space"
date: "2026-12-03"
published: "2026-12-03T18:26:00-08:00"
summary: "Ai2 released Molmo 3 in 4B and 8B sizes with open weights, data and code, adding depth, surface orientation and 3D grounding skills aimed at robotics and AR."
tags:
  - AI
  - Open Models
  - Robotics
  - Ai2
  - Molmo 3
category: AI
sources:
  - title: "Ai2: Molmo 3: Bringing 3D understanding and grounding to an open vision-language model"
    url: "https://allenai.org/blog/molmo3"
draft: false
---

The Allen Institute for AI (Ai2) has released Molmo 3, a family of vision-language models built to understand 3D space as well as images and video. The 4B and 8B models come with open weights, the training data and the training code.

## What it adds

Vision-language models can describe a picture well and still struggle with where things are in space. Ai2 says Molmo 3 can estimate how far away an object is, work out which way a surface faces, find the same point across different camera views (and notice when it is hidden), and locate objects from a text description using points, segmentation masks or 3D bounding boxes.

## How it compares

In Ai2's own evaluations, Molmo 3 beat closed models including Gemini 4 Argon and GPT-6 Astra on predicting depth and surface direction at a point, and led the open-weight models it tested on several pointing and spatial reasoning benchmarks. Used as the backbone of a robot control policy, the 4B model matched similarly sized Qwen models on standard manipulation tests and did better on more spatially demanding ones.

Molmo 3 is the last of four releases in Ai2's "Beyond the Model" week of open research, which also included [MolmoWeb 2](/posts/2026-12-02-ai2-molmoweb-2-open-web-agents).
