---
title: "Google DeepMind's CANOS-PST and CANOS-Switch reroute power around grid bottlenecks in milliseconds"
date: "2026-12-11"
published: "2026-12-11T18:10:00-08:00"
summary: "In simulations of US-style transmission networks, DeepMind's two new models cut line overloads by 31% and 21% using hardware grids already have, hundreds to thousands of times faster than traditional optimizers."
tags:
  - Energy
  - Grid
  - Google DeepMind
  - AI
category: Energy
sources:
  - title: "Google DeepMind: Easing power grid congestion"
    url: "https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/"
draft: false
---

Google DeepMind has introduced two machine learning models, CANOS-PST and CANOS-Switch, that suggest how to steer electricity around congested transmission lines. They use equipment that is already on the grid instead of paying power plants to ramp up or down.

## The problem

Grids often have enough power but not enough line capacity to move it where it's needed. When a line nears its limit, operators usually turn down generation on one side of the bottleneck and turn it up on the other, which is expensive. DeepMind cites US congestion costs above $17 billion in 2025, and European congestion management costs of about €8.9 billion in 2024.

There are cheaper options. Phase-shifting transformers (PSTs) can control how much power flows down a line, and substation switches can change how the network is connected. But working out the right settings means solving alternating-current physics over a huge number of combinations, which is usually too slow for day-to-day operations.

## What the models do

Both models take a snapshot of the grid and predict control settings that obey the physics: transformer settings for CANOS-PST, and open or closed switches for CANOS-Switch. Each pairs a graph neural network with a built-in differentiable power flow solver.

DeepMind tested them on synthetic networks modeled on real US transmission systems, plus data from the ARPA-E Grid Optimization Competition:

- On a network with more than a thousand substations and 29 PSTs, CANOS-PST cut total line overloads by 31%. That matched a traditional optimizer, but ran two to three orders of magnitude faster.
- On a similar network with 15 switches, CANOS-Switch cut overloads by 21%. A fast approximate solver managed 10%, and a slower, accurate optimizer managed 20%.

## Not in control rooms yet

The results come from simulations only. DeepMind says both models need rigorous offline testing by grid experts before they're used in live operations, and real control rooms coordinate many kinds of equipment at once. Next, it wants to have one model handle several types of controls together. The models build on DeepMind's earlier CANOS model for generator dispatch, and the lab says fast solves could also help planners check whether new solar and wind projects can fit on the grid.
