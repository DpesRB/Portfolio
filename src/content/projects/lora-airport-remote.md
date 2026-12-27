---
title: LoRa remote for an airport bird-scaring system
summary: A handheld long-range remote for Gautam Buddha International Airport, on a custom ESP32 and LoRa board.
order: 2
date: November 2026
place: Gautam Buddha International Airport, Bhairahawa
result: Tested at 1.5 km, in use at the airport
chain:
  - { part: Four buttons, via: GPIO }
  - { part: ESP32 remote, via: "LoRa, 1.5 km" }
  - { part: ESP32 receiver, via: Output }
  - { part: Bird-scaring system }
stack: [ESP32, "Ra-02 (SX1278) LoRa", TP4056 charger, MT3608 boost converter, Embedded C, Custom PCB]
cover: ../../assets/lora-board.jpg
coverAlt: The remote's circuit board held in a hand, with an ESP32 module soldered on top
photos:
  - src: ../../assets/lora-remote-open.jpg
    alt: The open remote, showing its antenna, four red buttons, LoRa module, charging board and battery
    caption: The remote with its cover off. From the top are the antenna, status LED, four buttons, LoRa module, USB-C charger and battery.
  - src: ../../assets/lora-board.jpg
    alt: The remote's circuit board held in a hand, with an ESP32 module soldered on top
    caption: The other side of the board, with the ESP32 and the boost converter below it.
links:
  - { label: See the post on LinkedIn, href: "https://lnkd.in/p/ghMhcxG6" }
---

## The job

The airport's bird-scaring system needed a handheld remote that works over long distances, so I built one around LoRa radio.

## How it works

Pressing one of the four buttons makes the ESP32 send a command through an Ai-Thinker Ra-02 LoRa module. A second ESP32 and LoRa unit receives it at the other end. The remote runs on a 3.7 V cell, charged over USB-C by a TP4056 circuit, and an MT3608 converter steps the voltage up for the electronics.

## What I did

- Designed the PCB and soldered every component
- Assembled the unit in its 3D-printed case (the printing was done by another shop)
- Programmed the ESP32 in Embedded C
- Tested the link with the receiver at 1.5 km
