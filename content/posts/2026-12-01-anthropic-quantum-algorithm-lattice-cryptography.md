---
title: "Anthropic publishes a quantum attack on the lattice maths behind ML-KEM and ML-DSA, but experts say it is impractical"
date: "2026-12-01"
published: "2026-12-01T09:30:00-08:00"
summary: "Anthropic released papers describing a quantum algorithm against the structured-lattice problems under the ML-KEM and ML-DSA post-quantum standards. Cloudflare and outside cryptographers say it poses no practical threat today."
tags:
  - Anthropic
  - Cryptography
  - Quantum
  - AI Safety
category: AI
sources:
  - title: "Nature: Anthropic releases quantum code-breaking algorithm — but the Internet is safe for now"
    url: "https://www.nature.com/articles/d41586-026-03913-3"
  - title: "Cloudflare Blog: Post-quantum cryptography is still safe"
    url: "https://blog.cloudflare.com/pq-is-still-safe/"
draft: false
---

The cryptography rumours of the past week now have a concrete result attached. On November 30, Anthropic published four math papers, with Lean formalizations, describing a quantum algorithm aimed at the lattice problems that underpin ML-KEM and ML-DSA, the encryption and signature standards chosen to protect the internet against future quantum computers. Last week we covered [Scott Aaronson's warning](/posts/2026-11-28-aaronson-ai-labs-cryptography-bombshells) that AI labs were likely sitting on cryptography "bombshells"; this is the first one a lab has actually released.

## What the papers claim

According to Cloudflare's write-up, the main paper gives quantum algorithms for Module-LWE and Module-SIS, the "structured lattice" problems that ML-DSA relies on (ML-KEM depends only on Module-LWE). Nature reports that Anthropic shared the results privately with the Cryptography Incident Review Group at a closed meeting at MIT on November 16 before publishing them.

Anthropic itself said the work has no practical consequences for today's security systems, but that it lowers its long-term confidence in structured lattices.

## Why nobody needs to panic yet

Cloudflare gives two reasons the attack does not matter in practice:

- **The hardware does not exist.** A straightforward implementation would need a quantum computer with at least billions of logical qubits. Today's machines have on the order of thousands.
- **The runtime is "galactic".** The speed-up only appears at enormous scale. On the parameters actually deployed, the paper's own estimates put an attack on ML-DSA at around 2 to the power of more than a thousand operations, far slower than the best known classical attacks and well above the 2^128 security target.

MIT cryptographer Yael Kalai told Nature the result lives "in theoryland", and Oded Regev, whose 2005 work started lattice-based cryptography, said it gives researchers a better picture of where future upgrades should go. Cloudflare says it is continuing its post-quantum rollout and that 73% of human traffic to its network is already post-quantum encrypted.

Nature notes it is still unclear whether OpenAI, which was the subject of similar rumours, has found anything comparable.
