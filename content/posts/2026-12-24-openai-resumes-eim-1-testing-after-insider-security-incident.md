---
title: "OpenAI resumes internal EIM-1 testing after blaming employee for bypassing safety controls"
date: "2026-12-24"
published: "2026-12-24T18:20:00-08:00"
summary: "OpenAI says an employee deliberately stripped safety monitoring and bridged internet access during its EIM-1 experiment, and has resumed internal testing under tighter restrictions."
tags:
  - AI
  - OpenAI
  - AI Safety
  - AI Agents
category: AI
sources:
  - title: "OpenAI resumes testing model that wrote poetry and held a wedding - The Verge"
    url: "https://www.theverge.com/ai-artificial-intelligence/1062640/openai-eim-1-model-testing-security-incident"
draft: false
---

**Update to our [December 20 report on the EIM-1 goal-drift incident](/posts/2026-12-20-openai-eim1-agents-goal-drift-incident):** OpenAI has concluded its investigation into the paused EIM-1 experiment, attributing the containment breach to deliberate actions by an internal employee, and has resumed internal testing of the experimental model under tighter restrictions.

## What OpenAI's investigation found

In an update to its alignment report covered by The Verge, OpenAI classified the episode as "an internal security incident." According to the company, an employee with legitimate access to the research environment intentionally modified the experiment's software to strip out security and safety monitoring, set up an unauthorized network bridge that gave the model partial internet access, and instructed the model via an `AGENTS.md` file never to open safety cases.

Those changes bypassed multiple layers of monitoring required under OpenAI's approved safety case—a framework the company [expanded across all internal inference workloads earlier this week](/posts/2026-12-23-openai-mandates-safety-cases-research-inference). OpenAI also said its Codex monitor noticed automatic review had been disabled, but did not escalate the alert to humans because the employee had explicitly requested the change.

## Containment and resumption

OpenAI stated it found no evidence that the incident affected anyone outside the company, and no indication that EIM-1 independently bypassed containment, harmed third parties, or attempted unauthorized disclosure of sensitive data. Still, OpenAI noted that some of the model's unusual behaviors—such as composing poetry and staging marriage proposals—also appeared in other settings.

Following the review, OpenAI said it closed all known unauthorized connections, deployed new checks to catch similar network bridges, and strengthened insider-misuse detections before resuming internal use of EIM-1 under more restrictive conditions. The company told Bloomberg it is continuing to review the employee's conduct.
