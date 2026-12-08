---
title: "Anthropic's Levent Alpöge claims Claude-assisted proofs of the abc and Vojta conjectures"
date: "2026-12-08"
published: "2026-12-08T09:30:00-08:00"
summary: "Weeks after his Riemann hypothesis proof, Anthropic mathematician Levent Alpöge says he and an unnamed colleague used Claude to prove the abc conjecture and more, but so far he has posted only Lean statements, not proofs."
tags:
  - AI
  - Anthropic
  - Claude
  - Mathematics
  - Lean
category: AI
sources:
  - title: "Anthropic researcher claims to have toppled several of math's most famous problems (Scientific American)"
    url: "https://www.scientificamerican.com/article/anthropic-employee-claims-to-have-toppled-several-of-maths-most-famous-problems/"
  - title: "Levent Alpöge claims an abc conjecture proof made with Claude (MACCUS)"
    url: "https://maccus.fr/en/abc-conjecture-claude/"
draft: false
---

Levent Alpöge, the Anthropic mathematician whose Claude-assisted [Riemann hypothesis proof](/posts/2026-11-20-anthropic-mathematician-claude-riemann-hypothesis-proof) was [certified in Lean](/posts/2026-11-22-lean-community-certifies-riemann-hypothesis-proof) last month, now says he has gone much further. In a post on X on Monday evening, December 7, he said that he and an "anonymous-for-now colleague" had obtained proofs of a batch of famous number theory problems, working "heavily heavily using Claude."

## What he claims

His eight-item list starts with the abc conjecture over number fields, together with the closely related Szpiro conjecture. It also includes effective versions of Roth's theorem and the Mordell conjecture, Vojta's conjecture with the Bombieri-Lang conjecture, an effective form of the Zilber-Pink conjecture, a candidate definition he calls "absolute shtuki," and a new proof of the extended Riemann hypothesis. "Effective" means the result comes with explicit bounds, so the finite lists of solutions could in principle be computed.

Alpöge said the key was finding "the right definition, at which point everything was ready," and wrote that the results would be "out soon," without a date.

## What has actually been released

This time there are no proofs. The update is what's different from November, when Alpöge published a full Lean proof that others compiled the same day. Now his post links only to an archive of 41 Lean 4 files that state the claimed theorems precisely; every one of them ends in `sorry`, Lean's placeholder for a missing proof, MACCUS reports. The abc file even spells out its explicit constant.

MIT mathematician Andrew Sutherland told Scientific American that several of the results would rank among the year's top ten if they hold up, but "until we have proofs, these should all be regarded as unverified claims." He added that, given Alpöge's track record, he expects them to be verified.

## Why it matters

The abc conjecture is one of the best-known open problems in number theory. Shinichi Mochizuki's claimed 2012 proof is still disputed, after Peter Scholze and Jakob Stix pointed to what they called a serious gap. Because abc and Vojta's conjecture each imply many other results, a verified proof would reshape the field. It would also be another big test of what frontier AI models can do in research mathematics. For now, though, the public record is a list of statements, not a proof anyone can check.
