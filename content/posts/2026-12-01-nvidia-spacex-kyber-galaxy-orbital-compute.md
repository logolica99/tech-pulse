---
title: "Nvidia and SpaceX codesign Kyber Galaxy to put Vera Rubin servers in orbit"
date: "2026-12-01"
published: "2026-12-01T09:30:00-08:00"
summary: "Nvidia launched a space computing platform built around Kyber Galaxy, a space-qualified Vera Rubin NVL72 system codesigned with SpaceX for solar-powered orbital data centers on SpaceX satellites."
tags:
  - Nvidia
  - SpaceX
  - Data Centers
  - Satellites
category: Space
sources:
  - title: "NVIDIA: NVIDIA Launches Vera Rubin NVL72 Space Computing Platform in Partnership With SpaceX"
    url: "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Vera-Rubin-NVL72-Space-Computing-Platform-in-Partnership-With-SpaceX/default.aspx"
draft: false
---

Nvidia on Tuesday announced NVIDIA Space Computing, a hardware and software platform for running AI in orbit, centred on a system called Kyber Galaxy that it designed together with SpaceX.

It is the first concrete hardware tied to SpaceX's orbital data center plans, a week after the [FCC conditionally approved up to 1 million Starmind satellites](/posts/2026-11-25-fcc-authorizes-spacex-starmind-million-satellites).

## What Kyber Galaxy is

Kyber Galaxy packs a Vera Rubin NVL72 system, 72 Rubin GPUs and 36 Vera CPUs linked by NVLink, into a space-qualified design. Nvidia says it offers the same compute density as the ground version in a third of the size, with radiation tolerance, recovery from single-event upsets, low-outgassing materials and no cables.

The systems are meant to ride on SpaceX satellites in low Earth orbit that run entirely on solar power. Heat is moved by liquid-cooling loops to deployable radiators that dump it into space.

## Why put GPUs in orbit

Nvidia pitches two uses: taking inference work off power-constrained data centers on Earth, and processing Earth-observation data close to where satellites collect it, for things like disaster response and climate monitoring. The design is also meant to be a reference architecture other space companies can build on, and Nvidia is extending its CUDA software, including new geospatial libraries cuGeo and cuRF and the GeoNeMo toolkit, to orbit.

Elon Musk said in the announcement that full Starship reuse will make it possible to launch Starmind satellites with supercomputers "at a scale that was once unimaginable." Nvidia did not give a launch date or pricing in the release.
