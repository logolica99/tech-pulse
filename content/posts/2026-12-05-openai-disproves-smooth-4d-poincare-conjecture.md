---
title: "OpenAI says an unreleased model disproved the smooth 4D Poincaré conjecture"
date: "2026-12-05"
published: "2026-12-05T18:20:00-08:00"
summary: "OpenAI posted six AI-written manuscripts and a Lean proof claiming exotic four-spheres exist, which would settle topology's last open Poincaré question. Mathematicians have only begun checking the work."
tags:
  - AI
  - OpenAI
  - Mathematics
  - Lean
category: AI
sources:
  - title: "Nature: OpenAI claims another maths breakthrough as Poincaré conjecture falls to AI"
    url: "https://www.nature.com/articles/d41586-026-03994-0"
  - title: "OpenAI math repository: Exotic four-spheres and the smooth Poincaré conjecture (Lean scope notes)"
    url: "https://github.com/openai/math/blob/main/lean/docs/381.md"
  - title: "OpenAI preprint: Exotic four-spheres detected by Khovanov homology"
    url: "https://raw.githubusercontent.com/openai/math/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf"
draft: false
---

OpenAI says one of its unreleased AI models has shown that the smooth four-dimensional Poincaré conjecture is false. On December 4 the company added six manuscripts, credited simply to "OpenAI", to its public math repository, along with a formal proof written in the Lean proof assistant.

## What is being claimed

The smooth Poincaré conjecture in four dimensions asks whether every smooth space that has the shape of a 4D sphere is, smoothly, just the ordinary 4D sphere. The topological version was settled decades ago, and the smooth version is known to fail in some higher dimensions, but the 4D smooth case has stayed open. Nature calls it perhaps the most notorious open problem in topology.

OpenAI's lead paper, "Exotic four-spheres detected by Khovanov homology", opens with the line "We disprove the smooth four-dimensional Poincaré conjecture." It builds homotopy four-spheres from pairs of knots and uses skein lasagna modules, a tool built on Khovanov homology, to show they cannot be smoothly identical to the standard sphere. Other papers in the set reach exotic four-spheres by a second route, a count of nonabelian monopoles, and claim infinitely many of them.

## How far it has been checked

The papers have not been peer reviewed. OpenAI's own Lean notes say the formal proof uses a different argument from the papers: it builds the sphere from torus fillings and rules out a smooth match with a monopole count. So even a successful Lean check would confirm one exotic four-sphere, not the full 177-page Khovanov paper.

Paul Wedrich of the University of Hamburg told Nature that mathematicians have "just started to look at the details" and that one of the constructions appeared to have been checked in Lean. Stanford's Ciprian Manolescu said he was excited because the proof includes new ideas and partly builds on his own work.

Nature also reports that Anthropic mathematician Levent Alpöge obtained similar results on the conjecture but chose not to post them.

If the work holds up, it would join the Riemann hypothesis proof [covered here earlier](/posts/2026-11-22-lean-community-certifies-riemann-hypothesis-proof) among the major math problems AI has helped resolve this year.
