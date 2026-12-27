---
title: Soil moisture sensor
summary: An early university group project that reads soil moisture with an Arduino Uno.
order: 6
date: Second year of BIT
place: Gandaki University
result: Group project
chain:
  - { part: Resistive probe, via: Analog signal }
  - { part: Arduino Uno, via: Reading }
  - { part: Moisture level }
stack: [Arduino Uno, Resistive moisture sensor]
cover: ../../assets/soil-moisture.jpg
coverAlt: Wiring diagram of an Arduino Uno connected to a soil moisture probe
photos:
  - src: ../../assets/soil-moisture.jpg
    alt: Wiring diagram of an Arduino Uno connected to a soil moisture probe
    caption: How the probe connects to the Arduino.
links:
  - { label: View the code on GitHub, href: "https://github.com/DpesRB/Soil-Moisture-Sensor" }
---

## How it works

Wet soil conducts electricity better than dry soil. The probe has two legs that sit in the soil, and the Arduino reads the resistance between them as an analog value to estimate how wet the soil is.
