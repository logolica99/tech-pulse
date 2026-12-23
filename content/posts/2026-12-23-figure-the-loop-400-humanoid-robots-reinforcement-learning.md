---
title: "Figure puts 400 humanoid robots to work washing dishes in fleet-scale learning facility"
date: "2026-12-23"
published: "2026-12-23T09:23:00-08:00"
summary: "Figure unveiled The Loop, a research facility where 400 Figure 03 humanoid robots continuously wash dishes and upload trial-and-error data every five minutes to train shared AI policies."
tags:
  - Robotics
  - Humanoids
  - Figure
  - Reinforcement Learning
category: Robotics
sources:
  - title: "Figure: Introducing The Loop: Real-World Reinforcement Learning at Fleet Scale"
    url: "https://www.figure.ai/news/introducing-the-loop-real-world-reinforcement-learning-at-fleet-scale"
  - title: "Robotics.world: Figure puts 400 robots to work at fleet-learning research facility"
    url: "https://robotics.world/news/figure-loop-400-robots-fleet-learning"
  - title: "Technology.org: Figure Puts 400 Humanoid Robots to Work Washing Dishes to Teach Each Other"
    url: "https://www.technology.org/2026/12/23/figure-the-loop-400-humanoid-robots-dishes-reinforcement-learning/"
draft: false
---

Humanoid robotics company Figure has introduced The Loop, a dedicated research facility designed to test real-world reinforcement learning across a fleet of 400 humanoid robots operating simultaneously.

Inside the facility, 400 Figure 03 robots work continuously at home-style kitchen sink and dishwasher stations, performing a single everyday household task: washing dishes and loading dishwashers. Unlike simulation-heavy training pipelines, The Loop exposes robots directly to wet surfaces, real water, and physical slips.

Every five minutes, the entire fleet uploads both its successes and failures to a central repository. Figure uses that pooled real-world experience to fine-tune its largest models and pushes updated policies back to all 400 robots over the air, repeating the cycle continuously.

Housing hundreds of identical robots under controlled physical conditions also lets Figure split the fleet into competing cohorts. Engineers can run parallel experiments with different learning algorithms or reward functions while holding the environment steady enough to separate genuine policy improvements from experimental noise.

Figure has not yet published task success rates or quantitative learning curves from the facility, leaving the pace of improvement unverified for now. Still, the company argues that cracking reliable fleet-scale learning for 400 robots under one roof is the blueprint for eventually pooling experience across robots deployed in separate homes.
