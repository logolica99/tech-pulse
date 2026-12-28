---
title: "Tencent's Hypa runs robots through Claude Code and Codex, and doubles its model's simulated success rate"
date: "2026-12-28"
published: "2026-12-28T09:21:00-08:00"
summary: "Tencent Hunyuan's Hypa framework connects unchanged coding-agent harnesses to robots through a small set of tools; its post-trained Hy4-Hypa model rose from 34.0% to 64.7% average success on two simulated manipulation benchmarks."
tags:
  - Tencent
  - Hunyuan
  - AI Agents
  - Simulation
  - China
category: Robotics
sources:
  - title: "Tencent Hunyuan research: Hypa, scaling agents to the physical world"
    url: "https://hy.tencent.com/research/hypa"
draft: false
---

Tencent's Hunyuan team has published Hypa (Hunyuan Physical Agent), a research framework built on the idea that controlling a robot does not need a separate kind of intelligence. Instead, Tencent argues, a general digital agent that can already reason, plan, call tools and work through long tasks can be pointed at a robot.

## How it works

Hypa keeps existing coding-agent harnesses such as Claude Code and Codex unchanged and only adds a minimal tool interface that wraps the robot's observations, state and actions. Tencent says it wants to release this as a clean, shared framework, with no privileged information, for fairly measuring how well foundation models do in the physical world.

The second part is scale. Because simulated environments are just code, Tencent uses coding agents to build training scenes, make simple tasks harder and write the code that checks whether a task was completed. One pipeline assembles tasks from asset libraries; another, Any2Sim, rebuilds simulated environments from real robot demonstrations.

## Results

Tencent trained Hy4-Hypa from its Hy4 base model on a mix of 300,000 general agent trajectories (coding, computer use and similar work) and 100,000 robot-use trajectories. Averaged across the RoboDojo and RoboTwin 2.0 benchmarks, success on unseen task meanings and scenes rose from 34.0% to 64.7%. Average tokens per scene fell by about 66% and cost per task fell from $1.28 to $0.52, the team reports.

On RoboCasa365 kitchen tasks with a mobile single-arm robot, a setup absent from its training data, overall success went from 23% to 46%.

These are Tencent's own numbers, and they come from simulation. The team says real-robot validation and large-scale reinforcement learning are the next steps.
