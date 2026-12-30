---
title: "Xiaomi releases Xiaomi-Robotics-2, a robot model that ran 20 hours straight in its EV factory"
date: "2026-12-30"
published: "2026-12-30T09:13:00-08:00"
summary: "Xiaomi's new generalist robot foundation model handled more than 200 tasks in unseen environments without fine-tuning, and robots running it folded boxes for 20 hours on a factory line."
tags:
  - Robotics
  - Robot Foundation Models
  - Xiaomi
  - Xiaomi-Robotics-2
  - China
category: Robotics
sources:
  - title: "Xiaomi Robotics: Xiaomi-Robotics-2"
    url: "https://robotics.xiaomi.com/xiaomi-robotics-2.html"
  - title: "GitHub: XiaomiRobotics/Xiaomi-Robotics-2"
    url: "https://github.com/XiaomiRobotics/Xiaomi-Robotics-2"
draft: false
---

Xiaomi introduced Xiaomi-Robotics-2 on December 30, a generalist foundation model meant to let robots handle everyday tasks in places they have never seen, without being retrained for each job.

## Out of the box

Xiaomi says one set of model weights, with no extra fine-tuning, followed plain-language instructions to complete more than 200 tasks in real environments that were not part of its training. The tasks included handling soft objects like clothes and towels, opening doors and drawers, and using tools. Examples on the project page range from loading a washing machine to stirring food in a pan and closing cabinet doors.

## Learning new tasks

When fine-tuned on complex new tasks with the same small amount of data (under two hours per task on average), Xiaomi says the model reached more than twice the average success rate of its predecessor Xiaomi-Robotics-1 and of the open π0.5 model across six hard manipulation tasks. It matched those models even when they got five times as much data.

## Long runs

Xiaomi also stressed reliability. On a factory line, robots running the model folded boxes continuously for 20 hours. At home, it ran a laundry loading and storage task for more than 25 minutes on its own.

The company has published a technical report and a code repository, with model links on Hugging Face and ModelScope.
