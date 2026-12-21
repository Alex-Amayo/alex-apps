---
topic: Synchronizing Beat Timing Across Devices with Apple peer-to-peer Wi-Fi and Bonjour
featured: 1
steps:
  - Bonjour discovers the other device
  - The devices exchange timing messages over Apple peer-to-peer Wi-Fi
branches:
  - Both devices | Estimate clock drift
  - Lead deck | Send 20 updates per second
---
Two devices have their own clocks. Even if they start a song together, those clocks can drift apart.

I used Bonjour to find a nearby deck without a router. The devices exchange short bursts of messages to estimate the difference between their clocks. The lead deck sends its beat position over UDP 20 times a second, so the other device can place each beat on its own clock. Each device plays its audio locally.
