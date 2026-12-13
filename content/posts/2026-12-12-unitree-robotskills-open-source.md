---
title: "Unitree open-sources RobotSkills, a skill library that lets AI agents drive its robots"
date: "2026-12-12"
published: "2026-12-12T18:50:00-08:00"
summary: "Unitree released RobotSkills under Apache-2.0: skill files and code tools that let agents such as Claude Code or Codex make its R1-D, R1-7a and G1-D robots paint, play board games and tidy up, with no data collection or training."
tags:
  - Unitree
  - Humanoids
  - AI Agents
  - Open Source
category: Robotics
sources:
  - title: "unitreerobotics/unitree_robotskills (GitHub)"
    url: "https://github.com/unitreerobotics/unitree_robotskills"
  - title: "Unitree RobotSkills: Fully Open-Sourced, Continuously Updated (The Futurist)"
    url: "https://www.thefuturist.co/unitree-robotskills-fully-open-sourced-continuously-updated/"
draft: false
---

Chinese robot maker Unitree has released **Unitree RobotSkills**, an official open-source skill library for its robots. The pitch is simple: instead of collecting data and training a policy for each new task, you write a skill and hand it to an AI agent.

## How it works

Each skill is a `SKILL.md` file plus the code tools it needs, the same pattern AI coding agents use. Connect the library to an agent harness and the robot can do the task. The repository lists support for:

- **Robots:** R1-D, R1-7a, G1-D and more
- **Model families:** DeepSeek, Qwen, Claude, GPT and others
- **Agent harnesses:** DeepSeek-Harness, Claude Code, Codex and others

The README lists 18 skills across 15 kinds of task. Demo videos show navigation, painting, Gomoku, Chinese chess, making a sandwich, opening curtains, and putting a bottle in the bin, laundry in a hamper and shoes on a rack. Most demos run on an R1-D driven by Claude Fable 5.2 or GPT-6 Astra. Unitree says the skills were tested on real robots and that more are coming. The code is under the Apache-2.0 license.

## Why it matters

The release makes Unitree's robots a ready target for general-purpose AI agents. Behavior comes from frontier models reading skill instructions, not from task-specific training. That lowers the barrier for researchers and owners who want to try new tasks. It also lands as Washington and Beijing both tighten rules on Unitree-class robots.
