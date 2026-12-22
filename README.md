![Jammula Uday Kiran](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/signature.gif)

# Jammula Uday Kiran

**Embedded systems · Local AI · Guntur, India**

I study computer science at KL University. I run neural networks on microcontrollers, turn old phones into servers and build Android apps. **I’m looking for an embedded software or systems internship.**

[Portfolio](https://uday-os-five.vercel.app) · [Email me](mailto:2500031243@kluniversity.in) · [Engineering notes](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md) · [Code index](#where-to-start-in-the-code)

> **I gave a neural network a second processor. It got slower.**
>
> In one test, an ESP32 ran my model in **22 µs**. The round trip to a second board took **3,754 µs**, enough time for **170 local runs**.

[Read the timing code](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/9f12e983cb3c81ba383a902309f3eb9dd08c22ed/ESP32_Master/ESP32_Master.ino#L410-L458) · [Check the serial log](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/9f12e983cb3c81ba383a902309f3eb9dd08c22ed/benchmarks/benchmark-results.md)

## Featured projects

| Project | Engineering question | Stack |
| --- | --- | --- |
| [ESP32 inference](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator) · [Timing lab](https://udaykiranjammula-alpha.github.io/esp32-distributed-ml-accelerator/) | When does sending work to a second board cost more than computing it locally? | C++, ESP-NOW |
| [Uday AI](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server) · [Inference lab](https://udaykiranjammula-alpha.github.io/uday-ai-local-server/) | Can a Redmi 7A with 2 GB of RAM serve a language model? | Linux, llama.cpp |
| [Sentinel](https://github.com/Udaykiranjammula-alpha/ZOR-SENTINEL) · [Session demo](https://udaykiranjammula-alpha.github.io/ZOR-SENTINEL/session/) | What caused a stutter 15 minutes ago? | Python, Windows |
| [Sorzor](https://github.com/Udaykiranjammula-alpha/sorzor) · [Voice preview](https://udaykiranjammula-alpha.github.io/sorzor/) | Can a voice assistant ignore a sudden knock? | Kotlin, Android |
| [ZOR Music](#zor-music) · [Design study](https://udaykiranjammula-alpha.github.io/zor-music-showcase/) | Can I browse my library and return to the current lyric with one hand? | Kotlin, Android |
| [FileDNA](https://github.com/Udaykiranjammula-alpha/file-dna) · [Inspect a file](https://udaykiranjammula-alpha.github.io/file-dna/) | Does a file’s signature match its extension? | Electron, JavaScript |

**[▶ Watch Signal](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/signal.mp4)** · 30 seconds · Original score · [Silent edition](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/MOTION.md)

[Animation index](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/MOTION.md#on-the-bench) · [ZOR Gallery](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/ZOR.md)

## Engineering lab

### [01 · Distributed inference on ESP32](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator)

![Slowed ESP32 timing comparison with one mark per 22 microseconds and 170 complete local runs](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/dial.gif)

The first board computes its half **before** it sends the input. While it waits for the other eight values, it calls `delay(1)` between checks. That wait shows up in the turnaround time.

| Measured step | Time |
| --- | ---: |
| Full inference on one ESP32 | **22 µs** |
| Eight neurons on the remote board | 13 µs |
| Send request and receive result | **3,754 µs** |

The 13 µs of worker computation is already inside the round trip. For a single input I’d keep this model on one chip. [Replay the timing in Python](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#replay-the-timing).

**What would you change first?** [Speed up the worker](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#faster-worker) · [Change the wait loop](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#wait-loop) · [Batch inputs](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#batch-size)

**How long does the reply sit unread?** I’d timestamp the receive callback and the moment the waiting loop notices the reply. The difference would tell me how much time I could save by changing the loop.

[Read the experiment plan](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#next-experiment) · [Try the three engineering challenges](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/EXHIBIT.md)

![A pulse travels between two ESP32 boards](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/chips.gif)

![ESP-NOW carries an input vector to the worker and eight activations back](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/radio.gif)

### [02 · Uday AI on a Redmi 7A](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server)

![Neural connections light up across the Redmi 7A screen](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/phone.gif)

I used **Qwen2.5 0.5B Instruct** with llama.cpp in Termux. With Q2_K weights and a 2,048-token context, I observed roughly **450–600 MB** of process memory.

![A browser sends a prompt over Wi-Fi and the phone returns generated tokens](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/phone.gif)

[Inspect the launch settings](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server/blob/bb6058e7ca0a2e0428258c9974f0dca1de28a525/server/start-server.sh#L11-L29) · [Read the observations](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server#15-performance-observations) · [Follow a prompt](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/assets/flow.svg)

### [03 · FileDNA for Windows and Android](https://github.com/Udaykiranjammula-alpha/file-dna)

![A red scanner sweeps over the FileDNA fingerprint](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/files.gif)

![A scan of holiday.jpg reveals the five opening bytes of a PDF](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/header.gif)

A Word document can use a ZIP container. The header alone can’t tell me whether the document inside is valid. FileDNA keeps the hex view available so I can look closer.

[Read the matching rules](https://github.com/Udaykiranjammula-alpha/file-dna/blob/dae12a96b268c2cfb8f2ae2d9a0501db208146ca/electron/services/forensic-engine.js#L205-L251) · [See the inspector](https://github.com/Udaykiranjammula-alpha/file-dna/blob/main/docs/screenshots/filedna-inspector-forensics.png) · [Five test cases](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#filedna)

## Where to start in the code

| If you’re interested in | Start here |
| --- | --- |
| C++ on ESP32 | [Where the timer starts and stops](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/9f12e983cb3c81ba383a902309f3eb9dd08c22ed/ESP32_Master/ESP32_Master.ino#L410-L458) |
| Python on Windows | [When Sentinel clears an alert](https://github.com/Udaykiranjammula-alpha/ZOR-SENTINEL/blob/f73d5f0e79f1750cf2010fc6ca21635e2b0bce3f/backend/app/services/diagnostics.py#L280-L295) |
| Kotlin on Android | [How Sorzor measures background noise](https://github.com/Udaykiranjammula-alpha/sorzor/blob/60662768e47f0152a65659820f4651d78e07c23a/app/src/main/java/com/uday/phoneai/service/VoiceInputHelper.kt#L64-L90) |
| Linux and llama.cpp | [The Redmi launch settings](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server/blob/bb6058e7ca0a2e0428258c9974f0dca1de28a525/server/start-server.sh#L11-L29) |
| Electron and file formats | [How FileDNA checks a signature](https://github.com/Udaykiranjammula-alpha/file-dna/blob/dae12a96b268c2cfb8f2ae2d9a0501db208146ca/electron/services/forensic-engine.js#L205-L251) |

## Twelve weeks of code

<!-- headline:start -->
**872 contributions** in 365 days · [125 in the last 7 days](#twelve-weeks-of-code) · 7/7 days active

*Snapshot 23 Dec, 03:26 IST · [GitHub calendar](https://github.com/Udaykiranjammula-alpha#js-contribution-activity-description)*
<!-- headline:end -->

<!-- pulse:start -->
**843 contributions** across **54 active days** · [Full year](#github-activity)

![Each column shows seven days of GitHub contributions, starting with the oldest on the left](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/weeks.gif?v=202612230326)

**Last 7 days** · 125 contributions, compared with 105 the week before. The busiest column was **18 Nov – 24 Nov** with **180**.

[Open animation](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/motion/weeks.gif) · [Daily counts](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/ACTIVITY.md) · Snapshot 23 Dec, 03:26 IST. Checked hourly. Today is partial.
<!-- pulse:end -->

## ZOR

I build ZOR to explore how software responds to sound, motion and changes in system load.

![ZOR with five rotating chrome rings forming the O](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/kinetic.gif)

**[▶ Four Forms](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/forms.mp4)** · 24 seconds · [Film chapters & source](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/MOTION.md#four-forms)

[Sentinel](#sentinel) · [Sorzor](#sorzor) · [Music](#zor-music) · [AI](#zor-ai) · [Amaravati](#zor-amaravati)

*Five animated banners and five engineering demos. [Open the animations individually](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/ZOR.md#motion-index). The [Sentinel gallery](https://github.com/Udaykiranjammula-alpha/ZOR-SENTINEL#visual-showcase) shows the actual Windows interface.*

### Sentinel

![A red pulse crosses the Sentinel processor and lights the signal trace](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/sentinel.gif)

**[ZOR Sentinel](https://github.com/Udaykiranjammula-alpha/ZOR-SENTINEL) · Windows hardware monitor**

A game stutters. By the time I open a monitor, the spike is gone. Sentinel keeps the last **15 minutes** in memory at one reading per second, so I can look back at the moment it happened.

![Simulated CPU load reaches 90% twice. Only the second interval lasts long enough to raise a warning.](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/sentinel.gif)

[Explore Sentinel in 3D](https://udaykiranjammula-alpha.github.io/ZOR-SENTINEL/) · [Trace the alert](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#zor-sentinel) · [Dashboard](https://github.com/Udaykiranjammula-alpha/ZOR-SENTINEL#visual-showcase)

### Sorzor

![Sound waves radiate from the Sorzor microphone as four lights flare in sequence](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/sorzor.gif)

**[Sorzor](https://github.com/Udaykiranjammula-alpha/sorzor) · Android voice assistant**

Sorzor measures background noise and waits for four consecutive readings above the threshold before checking for “Hey Zor”.

![Example microphone levels cross 1,600 four times in succession before Sorzor detects speech](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/wake.gif)

[Watch Resonance](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/motion/resonance.gif) · [Microphone example](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#sorzor) · [Read the Kotlin code](https://github.com/Udaykiranjammula-alpha/sorzor/blob/60662768e47f0152a65659820f4651d78e07c23a/app/src/main/java/com/uday/phoneai/service/VoiceInputHelper.kt#L64-L90)

### ZOR Music

![Gold markings turn on a red record label beneath a stationary ZOR Music stylus](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/music.gif)

**Android · Kotlin · Adapted from Echo Music**

![The record, lyric highlight and playback clock pause together at three seconds](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/vinyl.gif)

**A two-second pause.** In this design study, the record stops at 0:03. The highlighted lyric stays put until playback resumes and the audio reaches 0:04. A timer that followed the wall clock would have moved on without the listener.

[See the playback test](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#zor-music)

### ZOR AI

![Two chrome faces exchange light across the ZOR AI beam](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/ai.gif)

**Model comparison · Voice and text · Code execution**

![Simulated model A streams from second one to five. B streams from second two to four.](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/arena.gif)

**A starts first. B finishes first.** These are simulated times. A starts after one second and finishes at five. B takes two seconds to start and finishes at four. For the next test I use a real problem from Sentinel, deciding when a CPU spike deserves a warning.

[Try the comparison prompt](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#zor-ai)

### ZOR Amaravati

![Traffic lights follow the bend in the Amaravati road as the river shimmers](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/amaravati.gif)

**Playable city prototype · Three.js · Rapier**

![Top-down design study of a car stopping next to a wall. The player steps out on the open side.](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/curb.gif)

**What if the door faces a wall?** The cross marks the blocked exit. The dot shows the route I’d test on the opposite side. A clear landing spot still needs enough room for the first step.

[Watch The Avenue](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/motion/avenue.gif) · [Movement checks](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#zor-amaravati)

## More projects

[Browse all repositories](https://github.com/Udaykiranjammula-alpha?tab=repositories)

### The Redmi home lab

A Redmi 7A already has a camera, Wi-Fi and a battery. I tried three separate ways to use that hardware after its life as a daily phone.

![Three separate Redmi setups for DNS filtering, folder sync and camera alerts](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/lab.gif)

- [Home server](https://github.com/Udaykiranjammula-alpha/Redmi-7A-Turned-Home-Server-AdBlocker) — Filter DNS requests across a home network with AdGuard Home.
- [Private vault](https://github.com/Udaykiranjammula-alpha/Redmi-7A-Private-Cloud-Syncthing-Vault) — Keep folders in sync between devices with Syncthing.
- [Camera node](https://github.com/Udaykiranjammula-alpha/Redmi-7A-AI-Smart-Security-Camera) — Send motion alerts to Telegram.

**What happens when Wi-Fi drops?** A DNS client needs an answer now, a folder can catch up later, and a late camera notification might be useless. [See how I’d test each setup](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#redmi-home-lab).

### Desktop and application development

- [TITAN](https://github.com/Udaykiranjammula-alpha/titan-monitor-ultimate) — Track Windows resource usage, review history in SQLite and set alerts for sustained load.
- [Uday OS](https://github.com/Udaykiranjammula-alpha/uday-os) — Explore a portfolio through a simulated phone interface.
- [Campus grievance portal](https://github.com/Udaykiranjammula-alpha/STUDENT-GRIEVANCE-REDRESSAL-SYSTEM-SGRS-using-python) — Give students a tracking ID and let staff assign and resolve cases in Python.
- [Banking and loans](https://github.com/Udaykiranjammula-alpha/Banking-Loan-Management-System-using-c) — Calculate repayments and keep a linked list of transactions in C11.

## GitHub activity

<!-- activity:start -->
**872 contributions** · **42-day streak**

### Last four weeks

From | 7 days | Total
---|---|---:
25 Nov | `█▓▓▓▓▓▓` | 127
02 Dec | `▓█▓▓▓▓▓` | 104
09 Dec | `▓▓▓▓▓██` | 105
16 Dec | `▓▓▓▓▓██` | 125

One square per day, left to right. `·` 0 · `░` 1–4 · `▒` 5–9 · `▓` 10–19 · `█` 20+

[Open the full 365-day heatmap](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/mobile/activity.png)

![365-day contribution heatmap](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/activity.png?v=202612230326)

Last 365 days | Count
---|---:
Active days | 65
Longest streak | 42 days
Highest day · 25 Nov | 49
Last 7 days | 125
Previous 7 days | 105
Last 30 days | 545
December so far | 347

### Last 90 days

[Open the 90-day chart](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/mobile/orbit.png)

![A light traces 90 daily contributions clockwise from the top](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/orbit-6af10731ea32b83d.gif)

**843 contributions** on **54 days**. Longer rays represent more activity.

Updated 23 Dec 2026 at 03:26 IST. Checked hourly. The latest day may be incomplete.
<!-- activity:end -->

[Daily counts and monthly totals](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/ACTIVITY.md) · [Refresh history](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/actions/workflows/update-contributions.yml)

## Lens of Uday

![A road, fields and changing skies in Gaddamunugu](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/gallery.jpg)

I photograph the changing light over Gaddamunugu, India. For [Lens of Uday](https://github.com/Udaykiranjammula-alpha/lens_of_uday), I built a Three.js gallery that keeps the photographs, fonts and rendering library together. The main collection still works without a connection to the live photo feed.

![Last light, an animated illustration of birds crossing a vermilion sunset above palms and water](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/dusk.gif)

*Last light* · An illustrated view inspired by Gaddamunugu. [Watch the loop](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/motion/dusk.gif) · [How the gallery loads](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#photography)

## Get in touch

If you’re hiring an intern or testing a model on unusual hardware, I’d love to hear what you’re building. Tell me which device you’re using and where it starts to struggle.

[2500031243@kluniversity.in](mailto:2500031243@kluniversity.in) · [Technical notes](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md) · [Portrait](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/mobile/portrait.jpg) · [Static cover](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/mobile/cover.jpg)

[Back to the top](#jammula-uday-kiran) · [ZOR](#zor) · [Activity](#github-activity)
