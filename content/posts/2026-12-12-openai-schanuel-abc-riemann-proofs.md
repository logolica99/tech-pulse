---
title: "OpenAI posts claimed proofs of Schanuel's conjecture, abc and an extended Riemann hypothesis"
date: "2026-12-12"
published: "2026-12-12T18:30:00-08:00"
summary: "OpenAI added 12 AI-written manuscripts with Lean code to its math repository, claiming Schanuel's conjecture, an explicit abc bound and the Riemann hypothesis for every number field, overlapping Anthropic's Alpöge."
tags:
  - OpenAI
  - Mathematics
  - Lean
  - Anthropic
category: AI
sources:
  - title: "Math war erupts as OpenAI undercuts Anthropic proof claims (Scientific American)"
    url: "https://www.scientificamerican.com/article/math-war-erupts-as-openai-undercuts-anthropic-proof-claims/"
  - title: "openai/math repository README (GitHub)"
    url: "https://github.com/openai/math"
  - title: "MIT mathematician's checks pass OpenAI's Lean Riemann and abc proofs (MLQ.ai)"
    url: "https://mlq.ai/news/openai-posts-claimed-proofs-of-schanuels-and-abc-conjectures/"
  - title: "OpenAI just released a bunch of new math solutions (Business Insider)"
    url: "https://www.businessinsider.com/openai-math-solutions-list-2026-12"
draft: false
---

**Update:** A week after OpenAI [claimed a disproof of the smooth 4D Poincaré conjecture](/posts/2026-12-05-openai-disproves-smooth-4d-poincare-conjecture), and five days after Anthropic's Levent Alpöge [listed Claude-assisted results on abc and Vojta](/posts/2026-12-08-alpoge-claims-abc-vojta-proofs-with-claude) without posting proofs, OpenAI has dropped its own proofs on several of the same problems.

## What OpenAI released

On Saturday, December 12, OpenAI merged 12 new manuscripts into its public `openai/math` repository, bringing the collection to 748 manuscripts in 379 result families. The company says they were produced by an unreleased internal model and calls them "raw research data, rather than polished academic papers."

According to reporting on the release, the batch has three parts:

- **Transcendence:** papers building a framework OpenAI calls "arithmetic tensor geometry," including a short paper that claims to prove Schanuel's conjecture. If it holds, that would imply e and π are algebraically independent and settle the four exponentials conjecture.
- **Diophantine problems:** an explicit constant for the abc conjecture plus effective versions of Vojta-type and Zilber-Pink results.
- **Riemann:** a 145-page paper claiming that the zeros of the Dedekind zeta function of every number field lie on the critical line. For the rational numbers, that is the classical Riemann hypothesis, which Alpöge's Claude-assisted proof addressed in November. OpenAI says it reached it a different way.

OpenAI says roughly 42% of the collection's top-line results are formalized in Lean and warns that some unformalized results "could have issues." It also says it defers to mathematicians on credit and precedence.

## Early checks

MIT mathematician Andrew Sutherland posted independent verification runs on December 12. MLQ.ai reports that the Lean proof of the extended Riemann hypothesis passed all checks, three of four abc challenges passed, and the 1.4-million-line Schanuel proof passed export checks, though some kernel replays stopped early for lack of memory. Those checks only confirm that the code proves OpenAI's formal statements. Whether those statements match the papers' claims is a separate question. Scientific American adds that mathematicians found bugs in some other OpenAI proofs that may be easy to fix.

## The reaction

Scientific American describes a scramble in the math community. Mathematicians were most struck by the Schanuel result, which Anthropic has not claimed. Some noted that OpenAI's methods borrow from computer science rather than modern number theory. Others criticized both companies for racing to score points.
