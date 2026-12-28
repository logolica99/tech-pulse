---
title: "OpenAI now claims the full Birch and Swinnerton-Dyer conjecture in 2,478 pages of new proofs"
date: "2026-12-27"
published: "2026-12-27T18:25:00-08:00"
summary: "Eight days after claiming the rank half, OpenAI posted eight manuscripts and a Lean formalization claiming the strong BSD formula. An independent Waterloo machine check is under way, but no mathematician has reviewed the papers yet."
tags:
  - OpenAI
  - Math
  - Lean
  - Research
category: AI
sources:
  - title: "Michael Rubinstein (University of Waterloo): OpenAI's proof of the strong Birch and Swinnerton-Dyer conjecture"
    url: "https://www.math.uwaterloo.ca/~mrubinst/openai_bsd/"
  - title: "TechMeasured: OpenAI now claims the full Birch and Swinnerton-Dyer conjecture in 2,478 new pages"
    url: "https://techmeasured.com/science/openai-claims-full-birch-swinnerton-dyer-conjecture-2478-pages-what-is-checked"
draft: false
---

**Update:** On December 19 OpenAI claimed a proof of the rank part of the Birch and Swinnerton-Dyer (BSD) conjecture ([our earlier post](/posts/2026-12-20-openai-claims-birch-swinnerton-dyer-rank-proof)). It now says an internal model has proved the strong form too, including the formula for the leading term of the L-function, which is part of the Clay Millennium Prize statement.

## What was released

OpenAI added eight manuscripts, dated December 25, to its public openai/math repository. TechMeasured counted 2,478 pages across them, including a four-part series on "synthetic arithmetic cohomology" and separate papers on the strong BSD conjecture for elliptic curves over the rationals and for abelian varieties over number fields. The release also leans on the December 19 paper, which received a one-sentence correction that OpenAI says leaves the theorem unchanged.

Alongside the papers is a Lean 4 formalization with 11 formal statements. According to Waterloo mathematician Michael Rubinstein, the claims also include the Riemann hypothesis for elliptic curves over Q and Sato-Tate equidistribution.

## What has been checked

Rubinstein is running an independent machine check on University of Waterloo servers. As of his latest status, all 18,108 Lean modules compiled with zero errors, and the axiom, kernel-replay and Comparator checks were still running. He notes that these checks only show the Lean statements follow from Lean's standard axioms. Confirming that the formal definitions match the real mathematics is separate human work.

TechMeasured points out that no outside mathematician has publicly said they checked the papers, and Clay still lists the problem as open. The release itself notes limits, such as continuing the L-function only to a disk around s = 1.
