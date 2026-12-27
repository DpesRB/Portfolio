---
title: A lamp switched by brain signals
summary: An EEG headset paired with an ESP32, so that attention and eye blinks turn a lamp on and off.
order: 4
date: March to August 2026
place: Personal project
result: Switches a mains lamp hands-free
chain:
  - { part: MindWave EEG headset, via: Bluetooth }
  - { part: ESP32, via: Relay }
  - { part: Lamp }
stack: [ESP32, NeuroSky MindWave Mobile 2, Bluetooth, Wi-Fi web page, Relay]
captions:
  1-headset.jpeg: The NeuroSky MindWave headset.
links:
  - { label: See the post on LinkedIn, href: "https://lnkd.in/p/gg4VbKKV" }
---

## The idea

I wanted to control the lamp from my Esmart Switch project without touching anything.

## How it works

A NeuroSky MindWave Mobile 2 headset measures brain activity and works out values for attention and eye blinks. An ESP32 receives those values over Bluetooth and switches the lamp through a relay. The ESP32 also joins the Wi-Fi network and hosts its own web page for controlling the lamp.

## What I did

- Paired the headset with the ESP32 and read its attention and blink values
- Used those values to trigger the relay
- Built the web page that runs on the ESP32
- Reused the lamp and switch hardware from my final-year project
