---
title: "Nvidia unveils SuperSONIC, a single vision policy running humanoid tasks onboard Jetson Thor"
date: "2026-12-20"
published: "2026-12-20T09:15:00-08:00"
summary: "Nvidia's GEAR lab trained one unified RGB policy that lets a Unitree G1 climb stairs, open doors, and pick up objects in unseen buildings, with open-source code planned."
tags:
  - Robotics
  - Humanoids
  - Nvidia
  - Embodied AI
category: Robotics
sources:
  - title: "SuperSONIC: Scaling and Unifying Perceptive Skills for Humanoid Loco-manipulation — Nvidia GEAR Lab"
    url: "https://nvlabs.github.io/SuperSONIC/"
  - title: "NVIDIA's SuperSONIC Runs Stairs, Doors and Pickups on a Unitree G1 From One Policy — Humanoids Daily"
    url: "https://www.humanoidsdaily.com/news/nvidia-supersonic-unitree-g1-single-policy-loco-manipulation"
draft: false
---

Nvidia's GEAR research lab has introduced SuperSONIC, a unified vision-driven control system that enables a Unitree G1 humanoid robot to navigate unfamiliar buildings, climb stairs, open doors and drawers, and pick up and place everyday objects using a single neural policy. Both the perception and control stacks run entirely onboard an Nvidia Jetson Thor computer carried in the robot's backpack, guided by short text prompts and visual targets selected on a tablet app.

SuperSONIC pairs a 50 Hz whole-body controller (System 0) with a camera-based perceptive policy (System 1) that predicts 1.6 seconds of future motion. Nvidia trained System 0 on roughly 3,328 hours of whole-body motion data—combining retargeted human movements, teleoperated demonstrations, and synthetic trajectories—and trained System 1 on more than 8,827 hours of simulated episodes alongside 1,467 hours of real-world demonstrations. Using a "real-to-sim-to-real" pipeline, 20,660 human-demonstrated pickups on the G1 were expanded in simulation into more than 1.53 million training episodes across 821 objects. Nvidia evaluated System 1 variants built on both GR00T 2 Lightning and Qwen3.5-9B.

In real-world tests on a 29-joint Unitree G1 EDU equipped with parallel-jaw grippers, Nvidia reported a 94% success rate on tabletop pickups (allowing up to two retries), 97% navigation success in two previously unseen rooms, and 171 successful stair flights out of 176 in the wild. Harder interactions such as floor pickups and door opening reached 78%. Nvidia said it plans to open-source SuperSONIC and release the companion tablet control app.
