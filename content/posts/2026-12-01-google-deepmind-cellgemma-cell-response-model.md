---
title: "Google DeepMind releases CellGemma, an open model that predicts how cells respond to drugs and gene edits"
date: "2026-12-01"
published: "2026-12-01T18:15:00-08:00"
summary: "CellGemma is a small open model built on Gemma 4 that predicts how human cells react to drugs, cytokines and CRISPR edits. Its predictions helped researchers find drugs that made resistant thyroid cancer cells vulnerable to CAR T cells in the lab."
tags:
  - Google DeepMind
  - Biology
  - Open Weights
  - CellGemma
category: AI
sources:
  - title: "Google: CellGemma: Predicting cell responses to help accelerate cancer research"
    url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/"
draft: false
---

Google DeepMind has released CellGemma, an open foundation model that predicts how human cells will react to a treatment. Researchers can use it to screen thousands of drugs and gene targets on a computer before choosing which ones to test in the lab. It is released under the Apache 2.0 license, with weights on Hugging Face.

## How it works

CellGemma is built on the small Gemma 4 E4B architecture and runs on a single modern workstation GPU instead of a cloud cluster. It was trained on more than 564 million cell states and covers four kinds of intervention: small-molecule drugs, immune signalling proteins (cytokines), CRISPR gene edits and real treatments taken from patient tumour data.

The model gives each of nearly 20,000 human genes its own token and represents a cell as an ordered "sentence" of its active genes. Rather than predicting every gene, it outputs only the genes it expects to move up or down compared with a typical response. Google says CellGemma is one-sixth the size of its 27B model from last year and was the only model in its study to beat the population-average baseline on all 32 benchmark evaluations.

## The lab test

With academic partners, the team used CellGemma to look for ways to raise levels of GPNMB, a surface protein that CAR T cell therapies can target. It ran more than a million virtual simulations across a genome-wide screen and 15,000 drugs. When researchers tested the top-ranked drugs on thyroid cancer cells with little or no GPNMB, several drugs raised the protein's levels. Cells pretreated with those drugs were then cleared by GPNMB CAR T cells, which could not clear them on their own. Google calls this a lab proof of concept, not a clinical result.
