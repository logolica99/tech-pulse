---
title: "Google DeepMind launches Gemini Titanium, a gated cyber model that found 140 new Chrome bugs"
date: "2026-12-17"
published: "2026-12-17T09:30:00-08:00"
summary: "Gemini Titanium is Google's new cybersecurity model, open only to vetted defenders through a stricter Fairwind Beacon tier. Google says it found 140 unknown Chromium flaws and helped outside testers report over 100 zero-days in 48 hours."
tags:
  - AI
  - Google DeepMind
  - Cybersecurity
  - Gemini Titanium
category: AI
sources:
  - title: "Advancing frontier cyber defense with Gemini Titanium (Google)"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/"
  - title: "Google launches new Gemini Titanium cyber model – and a 'stricter' tier for access (ZDNET)"
    url: "https://www.zdnet.com/innovation/google-gemini-titanium-model-cybersecurity"
draft: false
---

Google DeepMind has released **Gemini Titanium**, a model built specifically for cyber defense. The general public can't use it. Access runs through **Fairwind Beacon**, a new, more tightly vetted tier of Google's Fairwind program for trusted defenders, reserved for approved critical-infrastructure operators, allied governments and authorized red-team and security research firms.

## What Google says it can do

Google built Titanium around seven jobs: finding vulnerabilities, proving them with exploits, penetration testing, patching, reverse-engineering malware, helping security operations teams and red-teaming AI systems. The company's reported results include:

- **Chrome:** used inside CodeMender, Google's automated bug-finding and patching agent, Titanium found **140 previously unknown vulnerabilities** in Chromium, including flaws that span several parts of the browser. Google says its patches beat other leading models in over 97% of cases.
- **Wiz:** inside Wiz's AI penetration tester, it went from a first clue to an unauthenticated cloud-access bypass in **15 minutes**, on a target where more than 370 earlier agent-hours had found nothing critical.
- **Mandiant:** starting with no access to a 9-computer test network, it found every known privilege-escalation path in under two hours.
- **Benchmarks:** 92.2% pass@1 on SEC-bench Pro.

Google also gave the model to five outside researchers and research groups for 48 hours. They reported **more than 100 zero-days** in critical systems, which are going through responsible disclosure.

## Why it matters

These are Google's own figures from chosen tests. Still, the release shows where frontier labs are heading: their strongest cyber models are kept behind vetting, and only approved defenders get them. Early Beacon partners include CrowdStrike, Palo Alto Networks, Fortinet, SentinelOne, Zscaler and Snowflake.
