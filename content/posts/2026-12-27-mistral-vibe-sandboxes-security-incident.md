---
title: "Mistral says an intruder got into some Vibe coding sandboxes in November"
date: "2026-12-27"
published: "2026-12-27T18:25:00-08:00"
summary: "Mistral AI disclosed that an unidentified third party accessed a limited number of Vibe sandboxes created on November 3 and 4, possibly exposing source code, uploaded files and credentials stored inside them."
tags:
  - Mistral
  - AI Security
  - AI Agents
  - Coding
category: AI
sources:
  - title: "Le Figaro: «Incident de sécurité» en novembre chez Mistral, qui a depuis renforcé sa plateforme"
    url: "https://www.lefigaro.fr/secteur/high-tech/ia-incident-de-securite-en-novembre-chez-mistral-qui-a-depuis-renforce-sa-plateforme-20261227"
  - title: "AI Weekly: Mistral says intruder accessed Vibe sandboxes on Nov 3-4"
    url: "https://aiweekly.co/alerts/mistral-says-intruder-accessed-vibe-sandboxes-on-nov-3-4"
draft: false
---

French AI company Mistral has confirmed a security incident in which an unidentified third party reached a "limited number" of sandboxes used by Vibe, its coding agent. The affected sandboxes were created on November 3 and 4, and Mistral says only those active during the attack could have been reached.

## What may have been exposed

According to the customer notice reported by AFP and quoted by AI Weekly, data that may have left those sandboxes includes source code from connected GitHub repositories, files uploaded to Vibe, the content and history of Vibe sessions, and any credentials or secrets users had stored there. Mistral says it cannot confirm exactly which data was in each sandbox or what was copied.

AI Weekly notes that the cloud version of Vibe gives each sandbox a GitHub token that can read selected repositories and push code on the user's behalf, which makes those tokens the main concern.

## Mistral's response

Mistral says the intrusion was contained within hours, stolen system credentials were revoked and the affected sandbox environments were decommissioned. Users were told to revoke and replace any credentials stored in the environment and to watch their accounts for unusual activity. AI Weekly reports that affected users were notified on December 24, roughly seven weeks after the intrusion, and that Mistral has not said when it detected the access.
