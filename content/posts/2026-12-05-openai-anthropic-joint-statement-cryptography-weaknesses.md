---
title: "OpenAI and Anthropic confirm their models found weaknesses in internet cryptography"
date: "2026-12-05"
published: "2026-12-05T18:21:00-08:00"
summary: "In a joint statement, OpenAI and Anthropic say unreleased models separately found long-standing weaknesses in some widely used cryptography, and that they will move their own systems to post-quantum encryption by mid-2027."
tags:
  - AI
  - Cryptography
  - Post-Quantum
  - OpenAI
  - Anthropic
category: AI
sources:
  - title: "OpenAI: Joint statement from OpenAI and Anthropic on recent advances in cryptography"
    url: "https://openai.com/index/joint-statement-recent-advances-cryptography/"
  - title: "AP: AI models from Anthropic and OpenAI found weaknesses in some of the ways data is protected online"
    url: "https://apnews.com/article/ai-artificial-intelligence-encryption-security-anthropic-openai-bd8ee8d5cfe695f147b2acd85f62b592"
draft: false
---

**Update:** On December 2, US agencies said frontier AI companies had disclosed new cryptography discoveries and urged a faster move to post-quantum encryption ([our earlier post](/posts/2026-12-03-nsa-cisa-post-quantum-warning-ai-cryptography)). Now OpenAI and Anthropic have said publicly that they are the labs behind those disclosures.

## What the companies said

In a joint statement on December 5, the two companies said researchers testing unreleased models at each lab separately found weaknesses in some of the cryptography that protects the internet over the past few months. They describe the flaws as being in the underlying mathematics and say they have always existed.

The companies say:

- The weaknesses do not affect NIST's post-quantum standards and are not an immediate threat to the public.
- They reported the findings to the US government promptly and worked with officials on what to disclose and when. The government's December 2 announcement referred to these discoveries.
- The findings are unrelated to Anthropic's recent papers on lattice cryptography.

## What they are doing about it

Both labs say they are pulling forward the move of their own systems to post-quantum cryptography, from several years out to the first half of 2027, with critical systems finishing earlier. They have restricted access to the findings, tightened security around their most capable models, and are not publishing their methods or exact discovery timelines. They also say they are adding safeguards so their commercial and internal models will not help people build new attacks on widely used cryptography.

The statement backs the government's call to speed up the post-quantum switch and argues that slowing legitimate research would not stop adversaries from making similar discoveries. AP notes that the companies have not said which cryptographic systems are affected.
