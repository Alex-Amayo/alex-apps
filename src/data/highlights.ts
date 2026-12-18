import { projects } from "./projects";

export const highlights = [
  {
    slug: "aux-dj",
    title: "Aux DJ Player",
    pitch: "Two iPhones. One DJ setup.",
    summary: "I built a real-time audio engine for scratching, changing tempo and keeping two decks in sync.",
    stack: "Swift · SwiftUI · C++ · Ableton Link",
    headline: "Building a DJ deck for iPhone.",
    layers: [
      ["SwiftUI", "Deck controls, loops and hot cues"],
      ["Audio engine", "Playback, scratching and key lock"],
      ["Essentia + Ableton Link", "Track analysis and shared timing"],
    ],
    questions: [
      ["How do the decks stay in sync?", "Each phone runs its own deck. I integrated Ableton Link to share tempo and beat phase across the local network. Each deck can send its own audio to an external mixer."],
      ["What happens when a DJ loads a track?", "I integrated Essentia’s C++ engine to analyze music on the device. It identifies tempo, beats and musical key so the DJ can plan a transition."],
      ["How does the deck handle tempo changes?", "I built the playback engine to respond to scratching and tempo changes in real time. Key lock lets the DJ change the playback speed while keeping the track in its original key."],
    ],
  },
  {
    slug: "key-lens",
    title: "Key Lens",
    pitch: "Music theory made easy.",
    summary: "I built a cross-platform sequencer with a C++ timing engine and native MIDI support for iOS and Android.",
    stack: "React Native · C++ · Swift · Kotlin",
    headline: "Building a cross-platform MIDI sequencer.",
    layers: [
      ["React Native", "Editing chords, melody and bass"],
      ["C++", "Sequencer timing and playback state"],
      ["Swift + Kotlin", "MIDI output on iOS and Android"],
    ],
    questions: [
      ["What keeps the sequencer in time?", "I put musical timing in C++. JavaScript sends edits to the engine, so the beat can keep moving while the interface handles touches and redraws."],
      ["How does the interface follow playback?", "The engine publishes its playback state. The React Native interface reads that state to show where the musician is in the sequence, using the same source of timing as playback."],
      ["How does Key Lens reach a hardware synth?", "I used Swift on iOS and Kotlin on Android to send MIDI through the native platform APIs. Musicians can control hardware synths or instruments in their recording software over USB or Bluetooth."],
    ],
  },
].map((item) => {
  const project = projects.find(p => p.title === item.title);
  const gallery = project?.screenshotSets?.[0];
  if (!project || !gallery) throw new Error(`Missing showcase for ${item.title}`);
  return { ...item, project, gallery };
});
