---
title: Fuel level monitoring for a petrol pump
summary: A sensor in the fuel tank that sends live readings to a web dashboard, day and night.
order: 3
date: April to July 2026
place: Annapurna Petrol Pump
result: Running for over 5 months
chain:
  - { part: Hydrostatic level sensor, via: Modbus over RS485 }
  - { part: WT32, via: Internet }
  - { part: Cloud dashboard }
stack: [WT32, RS485, Modbus, Hydrostatic sensor, Embedded C, Web dashboard]
captions:
  1-enclosure.jpeg: Inside the enclosure, with the power supply on the left and the controller board on the right.
links:
  - { label: Open the dashboard, href: "http://oil.shantiengg.com.np" }
  - { label: See the post on LinkedIn, href: "https://lnkd.in/p/gCv8Q2Cj" }
---

## The job

The petrol pump needed to know how much fuel is in its tank at any moment, without someone going to measure it.

## How it works

A hydrostatic sensor measures the fuel level from the pressure at the bottom of the tank. A WT32 reads it using Modbus over an RS485 line and sends each reading to a cloud server. The level then shows up live on a web dashboard, which I built with PHP and a relational database.

## What I did

- Connected the industrial sensor to the WT32 over RS485
- Sent the readings to the cloud and displayed them on the dashboard
- Installed the system on site, where it has been running for more than five months
