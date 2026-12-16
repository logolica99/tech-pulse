---
title: "Boston Dynamics' Atlas runs a full parts-sequencing job at Hyundai's Georgia plant, with 98% completion"
date: "2026-12-16"
published: "2026-12-16T09:19:00-08:00"
summary: "In a week-long pilot at Hyundai's Metaplant America, Atlas took orders from the factory's software, picked and scanned trim parts and filled sequencing dollies, needing help about every 20 minutes. Boston Dynamics says it is still about half as fast as production needs."
tags:
  - Robotics
  - Humanoids
  - Boston Dynamics
  - Atlas
  - Hyundai
category: Robotics
sources:
  - title: "Actions and Agents for Long-Horizon Work (Boston Dynamics blog)"
    url: "https://bostondynamics.com/blog/actions-and-agents-for-long-horizon-work/"
  - title: "Atlas Completes a Full Sequencing Job at Hyundai's Georgia Metaplant, Needing Help About Every 20 Minutes (Humanoids Daily)"
    url: "https://www.humanoidsdaily.com/news/boston-dynamics-atlas-hmgma-end-to-end-sequencing-pilot"
draft: false
---

Boston Dynamics has published results from a week-long proof of concept in which its Atlas humanoid ran an entire logistics job at Hyundai Motor Group Metaplant America near Savannah, Georgia, rather than one step of it.

The job was **sequencing**: taking parts that arrive from suppliers in single-part containers and regrouping them into dollies in the exact order cars are coming down the line. In a test cell built to mirror real factory conditions, Atlas handled jobs of 10 to 20 automotive trim pieces, each lasting more than 20 minutes. For every part it read the next order from the plant's Manufacturing Execution System (MES), pulled the right variant from the right supplier cart, carried it across the cell, scanned its barcode, slotted it into the dolly and reported status back to the MES. It also picked dropped parts off the floor and put them on a discard shelf, and paused when a person came within two meters.

## The numbers

According to Boston Dynamics' own evaluation, Atlas reached a **98% end-to-end part sequence completion rate** with a **9.5% intervention rate**, about one intervention every 20 minutes. Most interventions were spoken prompts such as "Atlas, you went to the wrong container," not teleoperation.

## How it works

The company describes three layers running at different speeds:

- A **50 Hz whole-body controller**, trained with reinforcement learning in simulation, for balance and safety.
- A **5 Hz unified action model** that drives all of Atlas's movement and manipulation, post-trained on about 400 hours of task data.
- A **reasoning layer** running about every three seconds in Boston Dynamics' Orbit software, using a fine-tuned version of Google's Gemini ER. It reads the job description as a natural-language prompt plus MES orders in JSON, breaks them into subgoals and handles exceptions.

Humanoids Daily notes that Boston Dynamics' internal benchmark priced frontier API models at more than $50,000 per robot per year to run as that reasoning layer on two shifts, one reason it fine-tunes its own.

## Not production-ready yet

Boston Dynamics is candid that Atlas is still "too slow for real production" and needs to work about twice as fast. It argues the bottleneck is now the quality of behavior data rather than its quantity. The company says Atlas will be ready for real production in 2027 and is expanding its Early Access Program beyond carmakers.
