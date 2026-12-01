---
title: "Embo unveils Cortex, a 35B-parameter humanoid brain trained from internet video"
date: "2026-11-30"
published: "2026-11-30T18:30:00-08:00"
summary: "Four days after its $110 million seed round, Embo showed Cortex, a single 35B-parameter model that runs humanoids through minute-long household chores autonomously, served from the cloud at 30 Hz."
tags:
  - Robotics
  - Humanoids
  - Embo
  - Robot Foundation Models
category: Robotics
sources:
  - title: "Embo: Introducing Cortex"
    url: "https://embo.com/cortex"
draft: false
---

Embo has shown its first product. Last week the startup [raised a $110 million seed round led by a16z](/posts/2026-11-26-embo-110-million-seed-robot-world-models) to build robot brains. On Monday it unveiled Cortex, which it describes as a humanoid "brain" that controls robots through low-level motor actions.

## What Cortex is

Cortex is a single transformer with 35 billion dense parameters, which Embo calls the largest humanoid control model so far. Embo pretrained it from scratch on internet video and other data, then post-trained it on data from its own humanoid fleet. The model runs in the cloud and sends commands to the robot 30 times a second.

## What Embo says it can do

- **Long tasks:** minute-long sequences that combine walking with several object interactions, including opening cabinets, dishwashers and fridges.
- **Many skills in one model:** more than 40 basic skills, such as picking up a bowl or pulling out a dishwasher rack. Embo says most tasks run at over 100 completions an hour, and some reach 700 an hour.
- **Recovery:** retrying after a missed grasp, picking up a bottle that falls, and carrying on after being pushed.
- **Scaling:** success rates improve with more training compute, following a power law across a 400x increase, according to the company.

Embo says all the demo videos show the robots acting fully autonomously, in real time and without cuts. The results come from its own test environment and have not been independently checked. Embo says its next focus is scaling the model to more varied scenes and objects.
