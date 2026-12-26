---
title: "How much internet traffic did GTA 6's launch generate? Nearly 2 exabytes over 10 days, Akamai says"
date: "2026-12-25"
published: "2026-12-25T17:42:00-08:00"
summary: "Akamai says it delivered more than 1,990 petabytes of GTA 6 to PS5 and Xbox consoles between November 9 and 19, 2026, while mitigating dozens of DDoS attacks."
tags:
  - GTA 6
  - Rockstar Games
  - Gaming
  - Launch
category: GTA 6
sources:
  - title: "Everyone Measured the GTAVI Spike. Akamai Helped Deliver the Game. — Akamai"
    url: "https://www.akamai.com/blog/edge/akamai-delivered-gtavi-launch"
  - title: "GTA 6 downloads hit nearly 2 exabytes, Akamai says — GGRecon"
    url: "https://www.ggrecon.com/articles/gta-6-downloads-2-exabytes-akamai/"
draft: false
---

**Short answer: Between November 9 and November 19, 2026, Rockstar's delivery partner Akamai transmitted more than 1,990 petabytes — nearly 2 exabytes — of Grand Theft Auto VI game files to PlayStation 5 and Xbox Series X|S consoles, peaking at roughly 65 Tbps on launch day.**

## Download volume and peak speeds

In a December 22, 2026 technical post-mortem, Akamai detailed the scale of delivering a 212 GB console release across two platforms at once:

- **Total 10-day volume:** More than **1,990 petabytes** (nearly 2 exabytes) delivered between the start of preloads on November 9 and unlock day on November 19, which Akamai compares to roughly **400 million HD movies**. Based on the 212 GB install size, GGRecon estimates that equals around **9.4 million full-size console downloads**.
- **Preloads absorbed most of the load:** **70%** of the total download volume had already reached players' consoles before unlock. Combined console traffic jumped roughly 50% when preloads opened, peaking near **55 Tbps**.
- **Launch-day peak:** Combined console traffic on Akamai reached approximately **65 Tbps** on November 19 — equivalent to more than 4 million simultaneous 4K streams, and more traffic than Akamai's entire global network carried at its all-time peak in 2017. After launch, console traffic settled around **40 Tbps**, still about 50% above pre-preload levels.
- **Regional midnight peaks:** Because GTA 6 unlocked at local midnight across more than 38 regional time zones, demand rolled across the globe rather than hitting all at once, peaking at **68 Tbps in the Americas**, **44 Tbps in EMEA**, and **14 Tbps in APAC**.
- **Broader internet records:** Internet exchange operator **DE-CIX** recorded a new **33 Tbps** peak across its exchanges when preloads began — a larger traffic jump than the 2026 World Cup final — while **Virgin Media** logged record UK broadband traffic.

More than **99%** of the download traffic (99.1% or higher on both console platforms) was served directly from Akamai's edge servers without hitting origin infrastructure. Akamai noted a few brief hiccups along the way, including elevated sign-in issues for several hours on November 18 and momentary request errors during regional midnight unlocks.

## DDoS attacks blocked during launch week

Alongside legitimate player downloads, Akamai says its security systems fended off sustained attacks aimed at Rockstar's infrastructure:

- **Launch-week DDoS mitigation:** Akamai Prolexic automatically stopped **dozens of DDoS attacks** during launch week, many larger than 100 Gbps. The largest peaked at **471 Gbps** and **75.4 million packets per second**, and Prolexic blocked more than **60 TB** of attack traffic that week alone.
- **Ongoing targeting:** Since August 2026, Akamai says Prolexic has prevented **more than 1,000 DDoS attacks** against Rockstar's infrastructure. One Rockstar Network Cloud Firewall deny rule matched more than **135 billion packets** between November 17 and 24, including **45.6 billion** in a single hour on November 18.
- **Website flood:** Akamai also blocked an HTTP flood of roughly **9.2 million requests** targeting `rockstargames.com` in under two minutes.

## Official or not?

The download volume, bandwidth peaks, and DDoS figures are **official partner data** published by Akamai on December 22, 2026, and the post includes an on-the-record statement from **Tom Shepherd**, Rockstar Games' Senior Vice President of Online Services, crediting Akamai's delivery system for the launch. Rockstar Games and Take-Two Interactive have not published an official total download count from these figures, and GGRecon's estimate of roughly 9.4 million full-size installs is an **unofficial calculation** based on Akamai's bandwidth total and the 212 GB file size rather than a confirmed sales figure.
