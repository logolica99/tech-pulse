---
title: "Researchers link two 60-qubit superconducting quantum chips with plug-in microwave cables"
date: "2026-12-24"
published: "2026-12-24T09:11:00-08:00"
summary: "A Chinese research team connected two 60-qubit superconducting processors using hand-removable microwave cables and mapped out how detuned protocols mitigate connector losses."
tags:
  - Quantum Computing
  - Superconducting
  - Hardware
  - Research
category: Other
sources:
  - title: "arXiv: Demountable microwave links between multiqubit superconducting processors"
    url: "https://arxiv.org/abs/2612.38188"
  - title: "Quantum Zeitgeist: Plug-in Microwave Links Join Two 60-qubit Superconducting Chips"
    url: "https://quantumzeitgeist.com/defense-superconducting-quantum-chips-detachable-links/"
draft: false
---

Researchers from China's National University of Defense Technology, the Chinese Academy of Sciences, and Hunan Normal University have connected two 60-qubit superconducting quantum processors using demountable microwave cables that can be plugged in and disconnected by hand.

Scaling superconducting quantum computers on a single monolithic chip faces steep hurdles in wiring density, packaging, and fabrication yield. Modular architectures—linking smaller, tested chips together—offer a practical path forward, and detachable connectors would let engineers swap out a defective processor module without rebuilding an entire cryostat assembly.

## Trading permanent links for serviceability

The main drawback of push-on connectors is signal loss. Because the demountable joints in this setup include normal-metal components rather than end-to-end superconducting paths, the interconnect channel is significantly lossier than permanently bonded links.

In their December 23 arXiv preprint, the team experimentally compared three quantum state transfer protocols across the lossy cable: double-swap, resonant hybrid, and detuned hybrid transfers. They found that detuning both qubits from the connecting bus reduces photon occupation in the lossy cable, raising peak transfer efficiency over resonant hybrid operation at the cost of a longer gate duration.

A three-state theoretical model matched the measured transfer maps, capturing the trade-off between lower cable-induced loss and extra qubit relaxation during longer gates. The authors say the framework gives hardware teams concrete rules for choosing transfer protocols across demountable and other loss-dominated quantum interconnects.
