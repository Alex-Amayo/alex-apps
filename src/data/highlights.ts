import { projects } from "./projects";

export const highlights = [
  {
    slug: "aux-dj",
    title: "Aux DJ Player",
    pricing: "$9.99",
    summary: "Use an iPhone or iPad as a DJ deck, import audio from Files, and connect two devices to an external mixer. I built the audio engine for scratching and tempo control, integrated on-device track analysis, and implemented device sync using Ableton Link and Apple peer-to-peer Wi-Fi. Devices share tempo and beat timing while playing their own audio locally.",
    stack: "Swift · SwiftUI · SwiftData · C++ · Core Audio · Network framework",
    capabilities: "Peer-to-peer Networking · Bonjour · Distributed Clock Sync · DSP · Memory Optimization",
    headline: "Building a DJ deck for iPhone and iPad.",
  },
  {
    slug: "key-lens",
    title: "Key Lens",
    pricing: "In-app purchases",
    summary: "Write chords, melodies and bass lines on your phone, then play them on a hardware synth. I built the sequencer in C++, offline-first sync for projects across devices, and a cloud-native backend for AI-assisted music generation.",
    stack: "React Native · TypeScript · Swift · Kotlin · C++ · Cloudflare",
    capabilities: "Native Modules · Offline-first Sync · BLE & USB · WebAssembly · AI Model Evaluation · Observability",
    headline: "Building a cross-platform MIDI sequencer.",
  },
].map((item) => {
  const project = projects.find(p => p.title === item.title);
  const gallery = project?.screenshotSets?.[0];
  if (!project || !gallery) throw new Error(`Missing showcase for ${item.title}`);
  return { ...item, project, gallery };
});
