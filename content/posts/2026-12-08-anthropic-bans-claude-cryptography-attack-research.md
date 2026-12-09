---
title: "Anthropic bars Claude from research on breaking widely used encryption, as NYT ties the AI finding to elliptic curves"
date: "2026-12-08"
published: "2026-12-08T18:23:00-08:00"
summary: "Anthropic now blocks all users, including its verified security researchers, from using Claude to look for new attacks on widely used cryptography. The New York Times reports the flaw the labs found is in elliptic curve cryptography."
tags:
  - AI
  - Anthropic
  - Cryptography
  - AI Safety
  - OpenAI
category: AI
sources:
  - title: "TechCrunch: Anthropic bans use of Claude to research vulnerabilities in widely used encryption"
    url: "https://techcrunch.com/2026/12/08/anthropic-bans-use-of-claude-to-research-vulnerabilities-in-widely-used-encryption/"
  - title: "Decrypt: Anthropic, OpenAI found flaw in weaker version of elliptic curve cryptography, report says"
    url: "https://decrypt.co/384794/anthropic-openai-found-flaw-in-weaker-version-of-elliptic-curve-cryptography-report"
draft: false
---

This follows our earlier stories on the [Anthropic and OpenAI joint statement](/posts/2026-12-05-openai-anthropic-joint-statement-cryptography-weaknesses) and the [NSA's push for limits on AI cryptography research](/posts/2026-12-07-nsa-weighs-limits-ai-cryptography-research). There are two new developments: Anthropic has made a formal usage ban, and there is a report on which kind of cryptography is affected.

## The new Claude safeguards

Anthropic said on Tuesday that Claude will no longer help with research aimed at finding new ways to break widely used cryptography. That covers attacks on today's standard algorithms and their post-quantum replacements, as well as the design of secure communication protocols. The safeguards are live in Mythos 5.2, Opus 5.5 and Fable 5.2 and apply to every user. That includes members of Anthropic's Cyber Verification Program, the vetted security professionals who normally get looser access for security work.

Anthropic admitted the filters may block "some non-violative work," including some mathematics that overlaps with cryptography, and said it will work to make that rarer. Encryption work that is not aimed at breaking widely used algorithms is not supposed to be affected.

## What the labs reportedly found

The New York Times reported, citing people familiar with the matter, that the weakness involves elliptic curve cryptography (ECC). ECC is a form of public-key encryption used in web browsing, banking and cryptocurrencies. According to the report, Anthropic found the weakness in October and OpenAI largely reproduced it in November. Some sources said the attack does not need a quantum computer. One said it seems to affect only a weaker version of ECC. The Times said it could not tell how serious the weakness is, and no specific curve has been named.

Both companies referred questions back to their joint statement. That statement said the findings do not affect NIST's post-quantum standards and are not an immediate threat to the public. The Times also reported that the NSA had asked both labs to keep further cryptography research within small teams working closely with the agency. One US official told the paper the agency does not believe it has legal authority to make such limits binding.
