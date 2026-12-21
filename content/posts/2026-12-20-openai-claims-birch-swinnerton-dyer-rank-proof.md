---
title: "OpenAI claims a proof of the Birch and Swinnerton-Dyer rank conjecture, and MIT checks pass its Lean formalization"
date: "2026-12-20"
published: "2026-12-20T18:17:00-08:00"
summary: "OpenAI posted manuscripts and Lean proofs claiming that the rank of any elliptic curve over the rationals equals the order of vanishing of its L-function at 1, and MIT's Andrew Sutherland reports all 48 independent checks passed."
tags:
  - AI
  - Mathematics
  - OpenAI
  - Lean
category: AI
sources:
  - title: "OpenAI claims to have solved another prestigious Millennium Prize problem in mathematics — The Verge"
    url: "https://www.theverge.com/ai-artificial-intelligence/1059950/openai-solves-another-millennium-prize-mathematics-"
  - title: "Add December 19 mathematics manuscripts and Lean formalizations — openai/math pull request #10"
    url: "https://github.com/openai/math/pull/10"
  - title: "Lean exports of OpenAI's proofs of weak BSD and related results — Andrew Sutherland, MIT"
    url: "https://math.mit.edu/~drew/openai-bsd/"
draft: false
---

OpenAI says it has solved the Birch and Swinnerton-Dyer conjecture, one of the seven Millennium Prize Problems. The claim came in a low-key post on X by OpenAI scientist Dan Roberts, who announced a "millennial update" to the company's online repository of math results, The Verge reports.

## What was claimed

The conjecture, open for about 60 years, links the rational solutions of equations describing elliptic curves to the behavior of their L-functions. OpenAI's repository update, merged on December 20 (UTC), adds four manuscripts credited to an unnamed internal model, along with Lean formalizations. According to the pull request notes, the main result shows that for elliptic curves over the rational numbers, the rank equals the order of vanishing of the L-series at 1, while "the leading coefficient remains undetermined in general." That is the rank, or "weak," form of the conjecture.

The same batch includes proofs that the Tate–Shafarevich group is finite for abelian varieties over number fields, the elliptic curve Riemann hypothesis over the rationals, the full Birch and Swinnerton-Dyer formula over global function fields, and the Tate conjecture for divisors on surfaces over finite fields.

## Independent checks

MIT mathematician Andrew Sutherland published Lean exports of the proofs so others can check them without building the roughly 19,775 modules involved. His page, updated December 20, reports that all 48 checks passed across six challenge statements, including one he extracted himself for the elliptic curve Riemann hypothesis. Each check used Lean's comparator and several kernels against challenge statements built independently.

## What it would mean

The Clay Mathematics Institute, which offers $1 million for each Millennium problem, requires a proposed solution to be published and to withstand at least two years of scrutiny with general acceptance from mathematicians, The Verge notes. The Verge also reports that mathematicians it consulted think earlier AI-assisted results appear to hold up, but that it is unclear whether AI-assisted solutions can qualify for the prize.

This follows [OpenAI's claimed proofs of Schanuel's conjecture, the abc conjecture and an extended Riemann hypothesis](/posts/2026-12-12-openai-schanuel-abc-riemann-proofs) earlier this month.
