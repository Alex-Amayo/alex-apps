---
topic: Moving Audio Off the JavaScript Thread with C++
featured: 2
steps:
  - React Native sends edits
  - C++ advances the song on the audio thread
branches:
  - Audio output | Play notes
  - MIDI output | Time messages
---
In my first version, drawing the interface and scheduling notes shared a JavaScript thread. A long render could make a note arrive late.

I moved the clock into C++. Every time the audio hardware asks for another block of sound, the engine works out which notes belong in it. The interface reads the playback position when it’s ready to draw.

To connect Key Lens to external MIDI devices over USB or Bluetooth, I used Kotlin on Android and Swift on iOS.
