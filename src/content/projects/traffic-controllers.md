---
title: Networked traffic controllers
summary: Traffic signal controllers built from bare PCB to on-site wiring, and connected to the Department of Roads' remote server.
order: 1
date: "2026"
place: Chitwan, Surkhet and Kathmandu
result: 12 controllers deployed
chain:
  - { part: WT32 clients, via: Ethernet }
  - { part: STM32 server, via: 4G }
  - { part: Department of Roads server }
stack: [STM32, WT32, Embedded C, Ethernet, 4G module, Custom PCB]
captions:
  1-cabinet.jpeg: Inside a controller cabinet, with the STM32 board at the top right and the row of client boards below it.
links:
  - { label: See the post on LinkedIn, href: "https://lnkd.in/p/gjMvS3zT" }
---

## The job

At Shanti Engineering I worked on these traffic signal controllers all the way from the circuit board to the roadside. They also had to connect to the Department of Roads' remote server.

## How it works

Inside each controller, an STM32 acts as the server and WT32 boards act as its clients. They talk over Ethernet, and every device has a fixed IP address. The STM32 also reports to the Department of Roads' remote traffic light server through a 4G module with a Nepal Telecom SIM.

## What I did

- Designed, assembled and fault-traced the PCBs
- Wrote the Embedded C firmware for the STM32 server and the WT32 clients
- Wired and installed the controllers on site

## Where they are

Six controllers are in Chitwan, four in Surkhet and two in Kathmandu. I also installed traffic lights in Pokhara.
