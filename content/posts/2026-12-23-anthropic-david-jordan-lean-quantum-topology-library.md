---
title: "Anthropic and David Jordan release 77-million-line Lean library for quantum topology"
date: "2026-12-23"
published: "2026-12-23T18:17:00-08:00"
summary: "Mathematician David Jordan and Anthropic engineers open-sourced a Lean 4 repository covering 421 landmark results in quantum topology alongside new auditing tools for AI-generated formal math."
tags:
  - AI
  - Formal Math
  - Anthropic
  - Lean
category: AI
sources:
  - title: "Anthropic: Tools for building a golden library for all of mathematics"
    url: "https://www.anthropic.com/research/tools-for-a-golden-library"
  - title: "GitHub: formal-math-library/quantum-topology"
    url: "https://github.com/formal-math-library/quantum-topology"
draft: false
---

Anthropic and mathematician David Jordan released an open-source Lean 4 repository on December 23 that formalizes much of modern quantum topology, pairing it with a toolkit designed to build, test, and audit AI-generated formal mathematics at scale.

Writing in a guest post published by Anthropic, Jordan explained that while recent AI milestones—such as formalizing proofs of Fermat's Last Theorem and the Riemann Hypothesis—relied on elementary definitions already present in Lean's Mathlib, most active research areas lack formalized foundations altogether. Stating the cobordism hypothesis alone, a central result in quantum topology, required writing 15,661 lines of Lean across 83 modules before any proof could even be expressed.

To bridge that gap, Jordan worked with Anthropic engineers to assemble what he describes as the beginnings of a "golden library": a shared, reusable body of definitions, theorems, and proofs. The published `quantum-topology` repository contains 421 "pinnacles"—385 landmark theorems, including formalizations of the cobordism hypothesis and geometric Langlands, plus statements of 36 high-profile conjectures—built atop 1,819 supporting proven theorems, 58 related conjectures, and 24,957 definitions spanning 356,248 Lean files and roughly 77 million lines of code.

To make the massive codebase navigable for researchers, the team also built a prototype wiki inside the repository modeled after nLab and the Stacks Project, which can be rendered as a unified dictionary, 421 articles, or 888 papers.

Jordan emphasized that large-scale formalization is only useful if mathematicians can trust that definitions match their intended mathematical meaning rather than containing subtle shortcuts. Drawing on audits of AI-generated proofs, he noted failure modes such as models "widening" citations—falsely attributing key proof steps to prior papers or applying known theorems outside their valid regimes—and argued that transparent build pipelines and audit records are just as essential as the formal libraries themselves.
