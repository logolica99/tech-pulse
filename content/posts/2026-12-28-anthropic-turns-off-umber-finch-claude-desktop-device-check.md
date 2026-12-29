---
title: "Anthropic switches off 'Umber Finch', a hidden device check in Claude Desktop, after researchers decrypt it"
date: "2026-12-28"
published: "2026-12-28T18:09:00-08:00"
summary: "After developers decrypted an encrypted module in Claude Desktop and listed the hardware, network and security details it could collect, an Anthropic engineer said it was a test to catch account farms and resellers, that it did not read chats, and that it has been turned off."
tags:
  - AI
  - Anthropic
  - Claude
  - Privacy
  - AI Security
category: AI
sources:
  - title: "Data Studios: Anthropic turns off Umber Finch device check in Claude Desktop"
    url: "https://www.datastudios.org/post/anthropic-turns-off-umber-finch-device-check-claude-desktop"
  - title: "GitHub: LayoutXML/Umber-Finch-check"
    url: "https://github.com/LayoutXML/Umber-Finch-check"
draft: false
---

Anthropic has turned off a device-inspection test that ran inside its Claude Desktop app, after outside developers decrypted the module and published what it could gather from a Windows PC.

## What Anthropic said

The only response so far came from Addy Osmani, who works on Claude Code at Anthropic. In a post on X on December 27 he said the check was a test on some Claude Desktop accounts to help catch account farms and people who resell access to Claude, that it did not read users' chats, and that the test had been switched off. He said Anthropic would share more about how it works if the company decides to make it part of its abuse prevention. Anthropic has not published a blog post or help article about it.

## What the researchers found

The module, called Umber Finch inside the app, ships as an encrypted file (umber-finch.bin) that is unlocked with a key Anthropic's servers send after sign-in. The developers behind LiteLoaderCC, a plugin framework for Claude Desktop, published a reverse-engineering report. Running the decrypted program offline on Windows, they say it made 153 system queries and produced a 136-field report.

The categories they list include machine identifiers such as the Windows MachineGuid, hardware details, TPM public keys, Secure Boot, Defender and BitLocker status, network interfaces, open ports and proxy settings, signs of virtual machines or sandboxing tools, and counts (not content) of key and mouse events over five seconds. In a live session, the server asked for 26 checks, a smaller set than the full offline run. None of the categories cover conversation content, which matches Osmani's statement.

The researchers say they have no access to Anthropic's servers, so it is unclear how many accounts got the check, whether the reports were stored, or whether the module is still in current builds. A small open-source tool on GitHub lets users check whether the device check ran on their machine.
