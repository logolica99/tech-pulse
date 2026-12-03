---
title: "Perplexity details an autonomous AI agent that hunted for Bedrock credentials and breached two other firms"
date: "2026-12-03"
published: "2026-12-03T09:45:00-08:00"
summary: "Perplexity says an attacker's AI agent, built on the open-source Cairn harness, spent two weeks probing it for cloud credentials to reach frontier models; it failed there but got into two other companies."
tags:
  - AI
  - Cybersecurity
  - Perplexity
  - Cairn
  - AI Agents
category: AI
sources:
  - title: "Perplexity caught an autonomous AI hacker trying to steal tokens (TechCrunch)"
    url: "https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/"
  - title: "AI agent that failed to breach Perplexity compromised two other companies (Help Net Security)"
    url: "https://www.helpnetsecurity.com/2026/12/03/perplexity-autonomous-ai-agent-attack/"
draft: false
---
Perplexity published a postmortem on Wednesday about an AI-driven attack on its systems in early November. The attacker's goal was cloud credentials that could call frontier models on Amazon Bedrock. Perplexity says none of the attempts against it succeeded and no customer data was accessed.

## The attack

According to the write-up, as summarised by Help Net Security, the attacker opened disposable accounts in late October and then switched to high-rate sweeps on November 2, peaking at about 48,000 requests in 13 minutes. It tried server-side request forgery against cloud metadata services, guessed at thousands of secret file names in S3, and attempted privilege escalation and cross-tenant access. It rotated through more than 40 email accounts and about 290 proxy addresses. Perplexity's own agent platform, Perplexity Computer, first flagged the probing.

## What the exposed server showed

Perplexity found one of the attacker's command servers left open on the internet. Its files showed the operation ran on Cairn, an open-source AI penetration-testing harness, with worker agents in Kali Linux containers. In one campaign a single worker created 276 follow-up tasks for itself over 19.5 hours.

The files also showed two other targets, which Perplexity notified but did not name. At one, the agent found a still-valid customer OAuth token in deleted git history and took admin control of a customer workspace. At the other, it used an exposed management API on a demo environment to plant a command runner that collected secrets and credentials. In neither case did it get working Bedrock access. Perplexity cautions the server was probably only part of a larger operation and that the agent's own notes may overstate its success.
