---
title: Esmart Switch
summary: My final-year project, a mains switch controlled from a phone app and by voice.
order: 5
date: March to April 2026
place: Gandaki University
result: Graded A
chain:
  - { part: Flutter app, via: MQTT }
  - { part: ESP32 with Tasmota, via: Isolating relay }
  - { part: AC lamp }
stack: [ESP32, Tasmota, MQTT, Flutter, Relay, Custom PCB]
captions:
  1-setup.jpeg: The switch board wired to the test lamp.
  2-app.jpg: The app connected to the relay board.
links:
  - { label: View the app's code on GitHub, href: "https://github.com/DpesRB/esmart-switch-app" }
  - { label: See the post on LinkedIn, href: "https://lnkd.in/p/gyF84b_f" }
---

## The idea

The full title is "Design and Implementation of an Isolated ESP32-Based IoT AC Switching System". The goal was to switch a mains lamp from a phone while keeping the low-voltage electronics separate from the AC side.

## How it works

The app sends a command over MQTT. An ESP32 running the Tasmota firmware receives it and drives a relay, which isolates the control circuit from the AC load. The lamp can also be switched by voice from the app.

## What I did

This was a team project. I did the PCB design, soldering, lamp wiring and firmware setup.
