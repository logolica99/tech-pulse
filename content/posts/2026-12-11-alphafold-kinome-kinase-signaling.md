---
title: "Google DeepMind's AlphaFold Kinome predicts which kinases switch which proteins on and off"
date: "2026-12-11"
published: "2026-12-11T09:21:00-08:00"
summary: "Built on AlphaFold 3, the new model ranks which signaling enzymes tag each protein site, and DeepMind and EMBL-EBI are releasing more than 150 million predictions for six species."
tags:
  - AI
  - Google DeepMind
  - AlphaFold
  - Biology
category: AI
sources:
  - title: "Google DeepMind: AlphaFold Kinome: Mapping the internal wiring of the cell"
    url: "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/"
draft: false
---

Google DeepMind has released AlphaFold Kinome, a model that predicts how kinases, the enzymes cells use to pass on signals, attach phosphate tags to other proteins. Those tags work like switches that turn proteins on or off. DeepMind says that for more than 95% of known phosphate sites, scientists still don't know which kinase does the tagging.

## How it works

The model is built on AlphaFold 3. It models the kinase, the full-length target protein and the needed chemical cofactors together in 3D. Peptide screens, a common lab shortcut, test kinases against short protein fragments, so they miss some of these interactions. For each site, AlphaFold Kinome ranks every candidate kinase and adds two confidence scores, so researchers can tell when to trust a ranking and when to set it aside.

## How well it does

DeepMind tested it on unseen human sites against all 372 active human serine and threonine kinases. On average, a known kinase appeared in the model's top 12 picks, compared with the top 33 for wet-lab peptide screens. That would cut a biologist's shortlist by nearly two-thirds, DeepMind says.

The model was trained only on human and mouse data. With no yeast training examples, it placed the true kinase at a median rank of 4 among the 109 active kinases of fission yeast, a species that split from mammals more than a billion years ago. Working with Sir Paul Nurse's lab at the Francis Crick Institute, the team switched off the cell-division kinase Ark1 in live yeast. Within minutes, targets the model had newly predicted lost their phosphate tags.

## What's released

With EMBL's European Bioinformatics Institute, DeepMind is adding more than 150 million predictions to the AlphaFold Database. They cover humans, mouse, fruit fly, nematode worm, budding yeast and fission yeast, and are free for non-commercial research. DeepMind also released an AlphaFold Kinome skill for its Google Antigravity agent tool.
