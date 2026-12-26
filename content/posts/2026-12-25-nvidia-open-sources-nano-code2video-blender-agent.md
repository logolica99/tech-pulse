---
title: "NVIDIA researchers open-source nano-code2video agent harness for editable 3D Blender films"
date: "2026-12-25"
published: "2026-12-25T18:16:00-08:00"
summary: "An NVIDIA research team open-sourced nano-code2video, an AI agent harness that writes Blender code to generate editable 3D scenes, along with a nano-skill that cuts token usage by 69%."
tags:
  - AI
  - Nvidia
  - Open Source
  - Agents
  - 3D
category: AI
sources:
  - title: "Nvidia's open-source nano-code2video agent turns code into editable 3D scenes — The Decoder"
    url: "https://the-decoder.com/nvidias-open-source-nano-code2video-agent-turns-code-into-editable-3d-scenes/"
draft: false
---

Researchers at NVIDIA led by Yukang Chen have open-sourced **nano-code2video**, an AI agent harness that generates editable 3D scenes and short films directly through Blender code rather than raw pixel diffusion.

To demonstrate the harness, the team paired nano-code2video with the publicly available GPT-6.3 Astra model to recreate a complex rally-racing sequence comparable to a demo OpenAI showed during its preview of the unreleased GPT-Ada model. According to the team, AI agents modeled the rally car down to its chassis, simulated suspension and tire physics, and rendered muddy water being cleared from the windshield inside a real Blender scene—allowing lighting, weather, and assets to remain fully editable afterward.

## Compute cost and the new nano-skill

Generating that showcase film was compute-intensive: the team reported using 515 agents running over 33 hours, consuming 6.28 billion tokens at an API cost of $4,518.60.

To address that overhead, the researchers also open-sourced an always-on **nano-skill** evolved from NVIDIA's Nanolize framework. Rather than letting agents produce verbose scripts and trimming them afterward, the skill guides coding agents to write compact code from the first line. According to Chen, testing the skill with GPT-6.3 Astra reduced token consumption by 69%, cut API spending by 53%, and shrank generated code volume by 51% without degrading final video quality.
