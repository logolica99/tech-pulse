---
title: "Mistral releases Crashtral, a physics model that predicts car crash deformation in seconds"
date: "2026-12-03"
published: "2026-12-03T09:45:00-08:00"
summary: "Mistral's first physics foundation model, Crashtral, predicts how a vehicle deforms in a frontal crash in seconds after training on 40,000 simulations; open weights are due in January 2027."
tags:
  - AI
  - Mistral
  - Physics AI
  - Automotive
category: AI
sources:
  - title: "Introducing Mistral Crash Dynamics (Mistral)"
    url: "https://mistral.ai/news/mistral-crash-dynamics/"
  - title: "Crashtral: A Foundation Model for Full-Vehicle Crash Simulation (arXiv)"
    url: "https://arxiv.org/html/2612.04257"
draft: false
---
Mistral has announced Mistral Crash Dynamics, nicknamed Crashtral, its first physics foundation model. It predicts how a vehicle's structure deforms in a frontal impact and returns results in seconds rather than the long runs of a classical finite element simulation.

## How it works

Crashtral takes a vehicle mesh with its parts and connectors, the impact speed, the starting distance to the barrier and a query time. It outputs node displacement plus stress and plastic strain for each deformable shell element at 5-millisecond steps. Mistral pre-trained it on 40,000 full-vehicle crash simulations across eight vehicles. The largest version has 1.5 billion parameters, and Mistral says accuracy keeps improving with more data and bigger models, which its paper describes as scaling laws for crash simulation.

## Availability

The model is an early preview, and Mistral says customers are testing it on their own crash data. Open weights are planned for Hugging Face in January 2027, after which companies can fine-tune it on their own vehicles through Mistral Forge. Mistral says Nvidia hardware and libraries powered the training and that the two are building open benchmarks for engineering AI models. It is part of Mistral's "Forged" family of specialised enterprise models.
