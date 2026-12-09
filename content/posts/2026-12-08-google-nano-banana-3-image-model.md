---
title: "Google launches Nano Banana 3, an image model that edits one object at a time and splits pictures into layers"
date: "2026-12-08"
published: "2026-12-08T18:22:00-08:00"
summary: "Google DeepMind's Nano Banana 3 can isolate and edit one object, split a flat image into layers, make backgrounds transparent and output editable SVGs. It is rolling out worldwide in Gemini, Search, Flow and the API."
tags:
  - AI
  - Google
  - Image Generation
  - Nano Banana
category: AI
sources:
  - title: "Google: Introducing Nano Banana 3"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/"
draft: false
---

Google released Nano Banana 3 on Tuesday and calls it its most precise image model so far. The main change is control: rather than regenerating a whole picture, you can change one piece of it and leave the rest of the scene alone.

## What's new

- **Edit one object.** Tap, doodle around, or describe something in a picture. The model finds that object's exact edges so you can change it without touching anything else.
- **Layers.** It can split a flat image into separate layers for the background, the objects and the text, and it fills in whatever was hidden behind each piece.
- **Exact colors and fonts.** Recolor something with a specific hex code, or restyle text by naming a font.
- **Transparent backgrounds** for stickers, icons and cut-out subjects.
- **Editable SVG output** in the API and Google Flow. You get a vector file where the text can still be edited, and Google says effects such as shadows and reflections adjust to the scene.

Google also says the model is better at keeping characters and products consistent across images, at multi-turn edits, at rendering and translating text, and at matching a brand style from several reference images. Native output is 1K or 2K, with upscaling to 4K and 8K. These are Google's own claims.

## Where it's available

It is rolling out worldwide in the Gemini app, Google Search and Gemini Notebook. Paying Google AI subscribers also get it in Google Pics, Docs, Slides and Drive. Developers can use it in Google Flow, Antigravity, AI Studio and the paid Gemini API tier. Integrations with Adobe, Figma Weave, Comfy and Unreal Engine are rolling out too.

Every image the model makes or edits carries Google's invisible SynthID watermark and C2PA Content Credentials.
