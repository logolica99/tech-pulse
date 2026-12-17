---
title: "Physical Intelligence releases π1, a robot model that handles tasks almost 7 minutes long"
date: "2026-12-16"
published: "2026-12-16T18:20:00-08:00"
summary: "Physical Intelligence's new π1 model reaches a 'physical task horizon' of just under seven minutes, ten times its previous best, as the startup reportedly closes a $1.5 billion round at a $20.6 billion valuation."
tags:
  - Robotics
  - AI
  - Physical Intelligence
  - Robot Foundation Models
  - Funding
category: Robotics
sources:
  - title: "π1: Expanding the Horizon of Physical Autonomy (Physical Intelligence)"
    url: "https://www.pi.website/blog/pi1"
  - title: "Physical Intelligence raises $1.5B at $20.6B to build robot brains (Dealroom News)"
    url: "https://dealroom.co/news/182611-physical-intelligence-raises-1-5b-at-20-6b-to-build-robot-brains/"
draft: false
---

San Francisco startup Physical Intelligence released π1 on December 16, the newest model in its π series of general-purpose "brains" for robots. The company's headline claim: π1 can make real progress on tasks that would take a skilled human teleoperator nearly seven minutes, about ten times longer than its previous best model.

## How it is different

Earlier π models were built by bolting robot control onto an existing vision-language model. π1 is instead pre-trained from the start with robot actions as a core data type next to images, video and text. Physical Intelligence calls this "action-native multi-modal pre-training." The model also:

- reasons at two levels, first picking the next subgoal for a task and then working out the physical motions needed for it;
- is trained to generate video as well as actions, so knowledge about motion and contact can carry over from video;
- uses a reinforcement-learning technique that conditions actions on predicted "advantage," aimed at doing each step well rather than just copying demonstrations.

Its understanding backbone has 8 billion parameters, which the company says is far smaller than the leading models it compared against.

## The seven-minute number

Borrowing the idea behind METR's time-horizon study for software agents, the team scored models on more than 300 generated instructions and estimated the task length at which each model gets halfway through. By that measure π1 reaches just under 7 minutes, versus 39 seconds for π0.7 from eight months ago and 8 seconds for π0.5. The company also reports 32 seconds for GPT-6.2 Astra and 20 seconds for Fable 5.2 on the same evaluation. These are Physical Intelligence's own measurements.

After extra task-specific data, the company showed π1 building a wire harness to spec, unpacking groceries, cooking a dish and putting away laundry. It calls π1 "an early demonstration" and says scaling the recipe is the next step.

## The money

The release landed alongside a report that the company has closed a $1.5 billion round at a $20.6 billion valuation. Dealroom, citing a person familiar with the matter who spoke to Forbes, says that is up from an $11.5 billion valuation earlier this year. Physical Intelligence did not announce the round in its π1 post.
