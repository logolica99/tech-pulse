---
title: "Horizon Robotics unveils HWM-0, a robot world model trained mostly on first-person human video"
date: "2026-12-10"
published: "2026-12-10T18:24:00-08:00"
summary: "Chinese chipmaker Horizon Robotics introduced HWM-0, a robot foundation model that predicts physical changes and generates actions, trained on about 107,000 hours of data that is mostly video of people doing everyday tasks."
tags:
  - Horizon Robotics
  - World Models
  - Physical AI
  - China
  - HWM-0
category: Robotics
sources:
  - title: "TechNode: Horizon Robotics unveils HWM-0 world model trained largely on human video"
    url: "https://technode.com/2026/12/10/horizon-robotics-unveils-hwm-0-world-model-trained-largely-on-human-video/"
draft: false
---

Horizon Robotics has introduced HWM-0, a foundation "world model" for robots. TechNode reports that one system handles understanding the task, predicting how the physical scene will change, and generating the robot's actions.

## Training data

The notable part is the data. HWM-0 learned from about 107,000 hours of physical interaction data, and most of it shows people, not robots:

- about 98,000 hours of first-person video of people doing everyday activities
- about 7,000 hours of robot data, covering 15 different robot bodies
- about 2,200 hours of simulation

Extra visual question-answering training helps link spoken instructions to objects, places and actions. Robot demonstration data is slow and costly to collect, so learning mostly from human video is one way to scale up training.

## Results

Horizon showed the model doing tasks such as hanging clothes, which needs two coordinated arms and handling of soft fabric. Its action system uses features from the predicted future scene to produce control commands, without waiting for full future video frames to be generated. The company reports a 75.75% average task-progress score on eight standard real-robot DROID tasks, along with results on eight simulation benchmarks. These are Horizon's own figures.
