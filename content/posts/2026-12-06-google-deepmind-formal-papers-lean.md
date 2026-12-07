---
title: "Google DeepMind opens Formal Papers, AI-written Lean proofs for thousands of math papers"
date: "2026-12-06"
published: "2026-12-06T18:09:00-08:00"
summary: "Google DeepMind has published Formal Papers, a public set of Lean 4 formalizations of published math and computer science papers that it says were generated autonomously by AI, with Gemini 4 listed as the model."
tags:
  - AI
  - Google DeepMind
  - Mathematics
  - Lean
category: AI
sources:
  - title: "Google DeepMind posts thousands of Gemini 4 Lean versions of math papers (MLQ.ai)"
    url: "https://mlq.ai/news/google-deepmind-posts-thousands-of-gemini-4-lean-versions-of-math-papers/"
  - title: "google-deepmind/formal-papers (GitHub)"
    url: "https://github.com/google-deepmind/formal-papers"
draft: false
---

Google DeepMind has opened Formal Papers, a public collection of machine-checked versions of published mathematics and computer science papers, written in the Lean 4 proof language. The project's README says the formalizations and their notes were generated autonomously by AI systems, and warns that it expects there to be mistakes.

## What's in it

The main repository, created on Dec. 4, holds a shared Lean library called PaperLib. The formalized papers live in more than 40 companion repositories sorted by publication period. MLQ.ai counted 2,631, 3,008 and 3,551 formalized works in the 2021, 2022 and 2023 repositories, with more than 3,900 visible in each of the 2024 to 2026 ones.

Each paper is its own Lean package with a metadata record. A sample record lists Google DeepMind as the author, "autonomous" as the method, Gemini 4 as the model and "agent-reviewed" as the review status, and notes that the paper's original authors were not contacted. DeepMind says it only formalizes permissively licensed works, such as CC BY or public-domain papers, and the code is released under Apache 2.0.

## Where the checking stops

Lean's kernel verifies every proof, so there are no unfinished steps. But DeepMind cautions that the definitions and theorem statements can still drift from what the paper actually meant, so a valid proof may prove a slightly different claim.

When a paper leans on a well-known result that would need missing background theory, PaperLib states it as an unproved "megatheorem" backed by a tracked axiom. An error in one of those statements would not be caught by proof checking. Per-paper notes flag discrepancies found during translation, which DeepMind says usually come from omitted conventions or AI mistakes, not errors in the original papers.
