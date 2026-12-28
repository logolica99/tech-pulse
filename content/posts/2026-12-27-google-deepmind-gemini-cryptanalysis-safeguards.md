---
title: "Google DeepMind adds safeguards to stop Gemini from helping break encryption"
date: "2026-12-27"
published: "2026-12-27T18:25:00-08:00"
summary: "DeepMind is rolling out safeguards on its newest Gemini models, Carbon and Neon, that refuse requests to break widely used cryptography, while still allowing defensive security, teaching and proof checking."
tags:
  - Google DeepMind
  - Gemini
  - AI Safety
  - Cryptography
category: AI
sources:
  - title: "Google DeepMind: Dedicated cryptanalysis safeguards for Gemini"
    url: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/"
draft: false
---

Google DeepMind says it has started rolling out safeguards on its latest Gemini models, currently Carbon and Neon, meant to stop people using them to break widely used encryption.

## What the models will refuse

According to DeepMind, the guardrails target requests to break common cryptographic schemes, weaken the hardness assumptions that cryptography relies on, or narrow gaps between computational complexity classes in ways that affect cryptography. Google is also updating its Generative AI Prohibited Use Policy to say explicitly that using its models to reduce the security of widely used cryptography is not allowed.

## Why now

DeepMind says recent research shows some widespread schemes are weaker than thought against attackers using AI or quantum computers, and that AI is speeding up cryptanalysis. It points to a December 2 advisory from the NSA, CISA and the Office of the National Cyber Director urging faster migration to post-quantum encryption, and says it joined seven other AI labs and internet companies in pledging to support that move.

## What still works

The company says defenders can still use Gemini to port code to post-quantum cryptography, use cryptographic libraries, run security reviews and do other defensive work. Educational study of cryptography and cryptanalysis is still supported, as is generating and checking mathematical proofs. DeepMind admits the guardrails will sometimes refuse requests they shouldn't and says it is working to reduce those false positives.
