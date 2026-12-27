---
title: "MiniMax says its M4 model designed a million-gate AI accelerator using Chinese chip tools"
date: "2026-12-27"
published: "2026-12-27T09:30:00-08:00"
summary: "MiniMax says its M4 model took an attention accelerator from RTL to physical layout on a 55 nm process using Chinese EDA software, with the FPGA prototype showing up to 7.86 times the energy efficiency of a GPU implementation."
tags:
  - MiniMax
  - Chip Design
  - EDA
  - AI Agents
  - China
category: AI
sources:
  - title: "MiniMax: MiniMax Forms Strategic Partnerships with Four Leading EDA Companies to Advance AI-Powered Chip Design"
    url: "https://www.minimax.io/blog/eda-chip-design"
  - title: "LavX News: MiniMax M4 AI lays out 55nm accelerator with Chinese EDA tools, claims 7.86x efficiency"
    url: "https://news.lavx.hu/article/minimax-m4-ai-lays-out-55nm-accelerator-with-chinese-eda-tools-claims-7-86x-efficiency"
draft: false
---

Chinese AI lab MiniMax says its M4 model has carried a chip design from code to layout, working inside a toolchain made almost entirely of Chinese electronic design automation (EDA) software. The company announced partnerships with four Chinese EDA firms and described the project in a research post.

## The accelerator

M4 wrote RTL code and test programs, ran the EDA tools itself, and revised the design based on verification and timing reports until it produced a physical layout for an accelerator built around MiniMax's own sparse attention method (MSA). The design targets ICsprout's 55 nm CMOS process with an open-source standard cell library. MiniMax lists about 7.4 million equivalent gates including memory, a 12.05 mm² die area and 308 mW of power at 100 MHz.

The design has not been made into silicon. It was validated on two FPGA platforms, where it passed 49.2 million test cases with bit-identical outputs and was used to handle part of the attention computation while generating a short video with MiniMax's H3 model. Under a 32K-token context and the same latency limit, MiniMax claims up to 7.86 times the energy efficiency of a CUDA implementation on an Nvidia RTX PRO 6000 Blackwell GPU.

## Training on real tools

MiniMax also plugged more than ten Chinese EDA tools from Empyrean Technology and others into its training environment so the model learns from real simulation and verification logs, and used M4 to convert 200 open-source analog circuit topologies into verified schematics at about 8.5 seconds each.
