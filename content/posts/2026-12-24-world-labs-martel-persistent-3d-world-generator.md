---
title: "World Labs unveils Martel, a generative model that builds persistent 3D worlds from one image"
date: "2026-12-24"
published: "2026-12-24T09:15:00-08:00"
summary: "World Labs and Mainframe Industries researchers introduced Martel, a generative model that turns a single image or top-down map into editable 3D Gaussian splats or PBR triangle meshes."
tags:
  - AI
  - World Models
  - 3D Generation
  - World Labs
category: AI
sources:
  - title: "World Labs: Martel: A Persistent 3D World Generator"
    url: "https://www.worldlabs.ai/blog/martel"
  - title: "arXiv: Martel: A Persistent 3D World Generator"
    url: "https://arxiv.org/html/2612.35454"
draft: false
---

World Labs, the spatial intelligence company co-founded by Fei-Fei Li and Justin Johnson, has published research on **Martel**, a generative model developed with collaborators at Mainframe Industries that turns a single conditioning image into an explicit, persistent 3D scene.

Unlike video-based world models that synthesize views frame by frame and can drift when a viewer looks away and returns, Martel commits to a single underlying 3D representation. Every rendered camera angle comes from the same geometry, keeping objects in place as users walk through generated environments interactively in a browser.

## Scaling native 3D generation

Martel builds on Atlas, World Labs' autoregressive diffusion framework for posed image generation, extending it to model 3D geometry and appearance directly. To work around the scarcity of native 3D training assets, the team unified both explicit 3D assets and RGB-D captures into a shared volumetric representation, expanding the available training data.

The model generates worlds hierarchically—first laying out large-scale structure across scenes up to 80-meter blocks, then filling in fine detail. Outputs can be exported either as 3D Gaussian splats or as triangle meshes with physically based rendering (PBR) materials, allowing generated worlds to be relit, modified, and opened in standard 3D creation tools.

## Tiling and interactive control

World Labs also demonstrated layout block tiling to extend scenes indefinitely beyond a single block, along with editing workflows driven by top-down maps and 3D outpainting. Users can reposition individual generated objects or steer scene layouts directly from editable floor plans and maps.
