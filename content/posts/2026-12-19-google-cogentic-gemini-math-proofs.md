---
title: "Google Research's Cogentic uses Gemini to prove eight open math results"
date: "2026-12-19"
published: "2026-12-19T18:19:00-08:00"
summary: "Google Research detailed eight mathematical breakthroughs produced with Cogentic, a Gemini-based multi-agent system, spanning number theory, game theory, combinatorics, and complexity."
tags:
  - AI
  - Google
  - Gemini
  - Math
  - Research
category: AI
sources:
  - title: "Mathematical proof discovery with Gemini — Google Research"
    url: "https://research.google/blog/mathematical-proof-discovery-with-gemini/"
draft: false
---

Google Research has published a set of eight mathematical research milestones produced with **Cogentic**, a multi-agent orchestration system built on Gemini models—including Gemini 4 Argon, Gemini 4 Carbon, and Gemini 4 Neon—working alongside internal and external domain experts.

## Number theory breakthroughs

In number theory, the team worked with mathematician Carlo Pagano on the **Cohen–Lenstra heuristics** (proposed in 1984 to describe the average behavior of class groups). Google says the system proved the first new exact case since 1971, pinning down the 5-torsion average to exactly 2 and bounding how much a second case (3-torsion) can vary.

The system also closed a theoretical proof gap in **integer factoring** that had stood since 1992. While the Number Field Sieve is heuristically believed to run in $L_N[1/3]$ time, the best provable runtime had remained stuck at $L_N[1/2]$. Google reports that Gemini produced the first proven algorithm matching the $L_N[1/3]$ exponent—though it is much slower than existing methods in practice—along with the first subexponential deterministic factoring algorithm ($L_N[3/4]$) and an improved theoretical bound for discrete logarithms in small-characteristic finite fields.

## Game theory, combinatorics, and complexity

Across game theory and theoretical computer science, Google highlighted six additional results:

- **Approximate Nash equilibrium:** A polynomial-time algorithm for computing a 1/5-approximate equilibrium in any two-player game, improving on the previous best guarantee of roughly 1/3 (~0.31) in what Google calls the largest advance in nearly 20 years.
- **Fictitious play convergence:** A proof that fictitious play converges exponentially more slowly as games grow ($T^{-\Theta(1/\sqrt{N})}$ versus $T^{-1/3}$), addressing a question open since 1959 (achieved concurrently with work by Abernethy, Lazarsfeld, and Wibisono).
- **Erdős–Hajnal conjecture for all paths:** After proving the 6-vertex path $P_6$ (verified by Junehyuk Jung and Joonkyung Lee), the system independently proved the conjecture for all paths $P_k$—concurrently with Tung H. Nguyen—along with several other tree-like graph families.
- **Graph edge reconstruction, log-rank, and sample compression:** Improvements to Harary's graph edge reconstruction bound ($\Omega(n \log n)$ to $1000n$), breaking the square-root barrier for the log-rank conjecture ($\sqrt{r}$ to $r^{1/2 - \varepsilon}$), and tightening polynomial sample compression for VC classes from $O(d^2 \cdot 2^d)$ to $O(d^2 \log^2 d)$.
