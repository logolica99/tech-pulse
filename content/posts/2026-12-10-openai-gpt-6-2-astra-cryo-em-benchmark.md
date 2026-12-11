---
title: "OpenAI says GPT-6.2 Astra can turn raw cryo-EM data into protein structures close to expert quality"
date: "2026-12-10"
published: "2026-12-10T18:19:00-08:00"
summary: "OpenAI and Ligo Biosciences released CryoAnalysisBench, 100 cryo-electron microscopy tasks. OpenAI says GPT-6.2 Astra matched or approached experts on many of them, often by writing its own processing software in a few hours."
tags:
  - OpenAI
  - Biology
  - Benchmarks
  - Astra
  - Cryo-EM
category: AI
sources:
  - title: "OpenAI: Reconstructing molecular structures with AI"
    url: "https://openai.com/index/reconstructing-molecular-structures-with-ai/"
draft: false
---

OpenAI has published a new benchmark for one of the slowest parts of structural biology: turning cryo-electron microscopy (cryo-EM) data into 3D molecular structures. The company says its GPT-6.2 Astra model, working as an agent, can do much of that analysis on its own.

## The benchmark

CryoAnalysisBench, built with Ligo Biosciences, has 100 tasks: 50 on reconstructing density maps, 30 on building atomic models from a map, 10 on the full path from raw microscope movies to an atomic model, and 10 on improving local resolution. The molecules range from 40 kDa to 3.4 MDa, plus a whole adenovirus particle, and include membrane proteins, ribosomes and amyloid fibrils. Each agent runs in an isolated container with no internet access, and its output is graded against an expert-built structure.

## OpenAI's results

- On three standard test samples, Astra's maps came within 0.1 Å of the published resolutions: 1.50 Å for apoferritin, 1.76 Å for β-galactosidase and 2.03 Å for the 20S proteasome.
- For more than 80% of the complexes, the protein backbone it built closely matched the deposited structure.
- It did this without standard cryo-EM tools such as RELION or Coot. Instead it wrote its own GPU code for motion correction, classification and refinement. Without those tools it finished map reconstruction in about half the time on average.

OpenAI also notes the limits. Astra has mostly reached expert level on easier complexes, and in some failed runs an early bad decision hurt the rest of the analysis. The company says better self-checking of intermediate results is needed before scientists can rely on it.

Cryo-EM analysis often takes experts weeks. This is the latest in a run of OpenAI science benchmarks, after protein design results in late November.
