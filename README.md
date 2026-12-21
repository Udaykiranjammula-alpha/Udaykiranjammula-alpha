![Jammula Uday Kiran](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/portrait.jpg)

# Jammula Uday Kiran

**B.Tech Computer Science · KL University · Guntur, India**

I build [ZOR](#zor), a collection of apps and experiments spanning Windows, Android and the web. I also experiment with hardware I already have. An old Redmi became a language model server. On two ESP32 boards, I found that waiting for eight numbers to come back over the radio took longer than running the entire neural network locally.

I’m looking for **embedded software and systems engineering internships**. I’m especially interested in measuring where time, memory and power go on small devices.

[Email me](mailto:2500031243@kluniversity.in) · [ZOR](#zor) · [Engineering notes](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md) · [GitHub activity](#github-activity) · [All repositories](https://github.com/Udaykiranjammula-alpha?tab=repositories)

## Twelve weeks of code

<!-- pulse:start -->
**801 contributions** across **53 active days** · [Full year](#github-activity)

![Each column shows seven days of GitHub contributions, starting with the oldest on the left](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/weeks.gif?v=202612211546)

**Last 7 days** · 109 contributions, compared with 93 the week before. The busiest column was **24 Nov – 30 Nov** with **157**.

[Open animation](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/motion/weeks.gif) · [Daily counts](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/ACTIVITY.md) · Snapshot 21 Dec, 15:46 IST. Checked hourly. Today is partial.
<!-- pulse:end -->

## ZOR

![ZOR wordmark with a red light orbiting the O](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/zor.gif)

I use ZOR to explore a design question. **What should an interface show while the machine is working?** On a PC, I want to know what caused a slowdown. On a phone, I want to know whether the assistant heard me and how to stop it.

### [ZOR Sentinel](https://github.com/Udaykiranjammula-alpha/ZOR-SENTINEL) · Windows

A game stutters for a second. By the time I open a monitor, the spike is gone. I built Sentinel so I can look back at what the hardware was doing.

A Python service reads hardware counters and sends updates to a React dashboard every second over WebSocket. I keep a lower-resolution history in SQLite so I can compare the live readings with an earlier session. The graphics view breaks down GPU use by process and tracks VRAM and clock speed.

[Explore the 3D showcase](https://udaykiranjammula-alpha.github.io/ZOR-SENTINEL/) · [See the dashboard](https://github.com/Udaykiranjammula-alpha/ZOR-SENTINEL#visual-showcase)

### [Sorzor](https://github.com/Udaykiranjammula-alpha/sorzor) · Android

With wake listening enabled, Sorzor listens for **“Hey Zor”** while you use other apps. A floating control opens the assistant over the current screen. The waveform responds to your voice. When the assistant works through a task, a progress banner shows the current step and keeps **Stop** within reach.

I’m interested in the handoff between listening and acting. A waveform tells you the microphone picked up sound. A step counter tells you the assistant has started doing something. Those need different signals.

### Inside the studio

- **ZOR Music** · My Android adaptation of Echo Music. I’m working on how the library, player and lyrics fit together on a small screen.
- **ZOR AI** · A workspace for comparing model responses side by side, trying code and switching between voice and text.
- **ZOR Amaravati** · A playable city prototype built with Three.js and Rapier. I’m testing how walking, driving and collisions feel on streets inspired by Andhra Pradesh.

## Selected work

### [01 · Distributed inference on ESP32](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator)

![Two ESP32 boards exchanging data](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/chips.jpg)

**Would a second processor make the model faster?** I wrote a small INT8 neural network in C++ and split its 16 hidden neurons evenly across two boards. I also ran the whole network on one board so I could check both speed and correctness.

![ESP-NOW carries an input vector to the worker and eight activations back](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/radio.gif)

The first board computes its half **before** it sends the input. While it waits for the other eight values, it calls `delay(1)` between checks. That wait shows up in the turnaround time.

Both versions returned `151, 137, 153, 124`. Here’s what I measured in that run.

| Measured step | Time |
| --- | ---: |
| Full inference on one ESP32 | **22 µs** |
| Eight neurons on the remote board | 13 µs |
| Send request and receive result | **3,754 µs** |

That 3,754 µs already includes the remote computation. The wait was long enough for **170 complete local runs**. For a single input, I’d keep this model on one chip. The next question is how many inputs I’d need to send together to make the second board worthwhile.

[Read the timing code](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/9f12e983cb3c81ba383a902309f3eb9dd08c22ed/ESP32_Master/ESP32_Master.ino#L410-L458) · [Check the serial log](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/9f12e983cb3c81ba383a902309f3eb9dd08c22ed/benchmarks/benchmark-results.md) · [See the comparison](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/assets/race.svg)

### [02 · Uday AI on a Redmi 7A](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server)

![On-device language model](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/phone.jpg)

**Can a phone with 2 GB of RAM serve a language model to a laptop?** I run the model and web server on the phone. The laptop only needs a browser and a connection to the same Wi-Fi network.

I used **Qwen2.5 0.5B Instruct** with llama.cpp in Termux. With Q2_K weights and a 2,048-token context, I observed roughly **450–600 MB** of process memory.

![A browser sends a prompt over Wi-Fi and the phone returns generated tokens](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/phone.gif)

**Why four threads on an eight-core phone?** The harder limit was heat. All eight cores could work on a reply, but the phone slowed down during longer sessions. I made **four threads** the default for steadier performance.

[Inspect the launch settings](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server/blob/bb6058e7ca0a2e0428258c9974f0dca1de28a525/server/start-server.sh#L11-L29) · [Read the observations](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server#15-performance-observations) · [Follow a prompt](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/assets/flow.svg)

### [03 · FileDNA for Windows and Android](https://github.com/Udaykiranjammula-alpha/file-dna)

![FileDNA fingerprint illustration](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/files.jpg)

**When should a file inspector warn you?** A PDF renamed to `holiday.jpg` is a straightforward mismatch. A Word document that starts with ZIP bytes is a more interesting case.

![A scan of holiday.jpg reveals the five opening bytes of a PDF](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/header.gif)

The first five bytes of the renamed PDF still read `25 50 44 46 2D`. Read them as text and you get `%PDF-`. Changing the filename leaves that signature intact.

The desktop inspector reads up to 512 bytes and checks known signatures. It also knows which extensions can share a container. Here’s how the same four bytes lead to two different decisions.

| Filename | Opening bytes | Decision |
| --- | --- | --- |
| `report.docx` | `50 4B 03 04` | Compatible |
| `holiday.png` | `50 4B 03 04` | Flag mismatch |

A Word document can use a ZIP container. The header alone can’t tell me whether the document inside is valid. FileDNA keeps the hex view available so I can look closer.

[Read the matching rules](https://github.com/Udaykiranjammula-alpha/file-dna/blob/dae12a96b268c2cfb8f2ae2d9a0501db208146ca/electron/services/forensic-engine.js#L205-L251) · [See the inspector](https://github.com/Udaykiranjammula-alpha/file-dna/blob/main/docs/screenshots/filedna-inspector-forensics.png) · [Five test cases](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#filedna)

## What I want to measure next

**When does splitting inference across boards pay off?** I’d start by comparing the current firmware with a version that sends the input before computing the local half. Then I’d vary the batch size and record both the time to the first result and the number of results per second.

[Read the experiment plan](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md#next-experiment) · [Try the three engineering challenges](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/EXHIBIT.md)

## More projects

**The Redmi home lab**  
The same phone has a battery, a camera and Wi-Fi. I’ve explored three other uses for it.

- [Home server](https://github.com/Udaykiranjammula-alpha/Redmi-7A-Turned-Home-Server-AdBlocker) — Filter DNS requests across a home network with AdGuard Home.
- [Private vault](https://github.com/Udaykiranjammula-alpha/Redmi-7A-Private-Cloud-Syncthing-Vault) — Keep folders in sync between devices with Syncthing.
- [Camera node](https://github.com/Udaykiranjammula-alpha/Redmi-7A-AI-Smart-Security-Camera) — Send motion alerts to Telegram.

**Desktop and application development**

- [TITAN](https://github.com/Udaykiranjammula-alpha/titan-monitor-ultimate) — Track Windows resource usage, review history in SQLite and set alerts for sustained load.
- [Uday OS](https://github.com/Udaykiranjammula-alpha/uday-os) — Explore a portfolio through a simulated phone interface.
- [Campus grievance portal](https://github.com/Udaykiranjammula-alpha/STUDENT-GRIEVANCE-REDRESSAL-SYSTEM-SGRS-using-python) — Give students a tracking ID and let staff assign and resolve cases in Python.
- [Banking and loans](https://github.com/Udaykiranjammula-alpha/Banking-Loan-Management-System-using-c) — Calculate repayments and keep a linked list of transactions in C11.

## Tools I use

| Area | Tools |
| --- | --- |
| Firmware and timing | C, C++, ESP32, ESP-NOW |
| Local inference | Linux, Android, Termux, llama.cpp |
| Desktop and web | TypeScript, React, Electron, SQLite |
| Automation and testing | Python, GitHub Actions |

## GitHub activity

<!-- activity:start -->
**830 contributions** · **41-day streak**

### Last four weeks

From | 7 days | Total
---|---|---:
24 Nov | `██▓▓▓▓▓` | 157
01 Dec | `▓▓█▓▓▓▓` | 103
08 Dec | `▓▓▓▓▓▓█` | 93
15 Dec | `█▓▓▓▓▓▓` | 109

One square per day, left to right. `·` 0 · `░` 1–4 · `▒` 5–9 · `▓` 10–19 · `█` 20+

[Open the full 365-day heatmap](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/mobile/activity.png)

![365-day contribution heatmap](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/activity.png?v=202612211546)

Last 365 days | Count
---|---:
Active days | 64
Longest streak | 41 days
Highest day · 25 Nov | 49
Last 7 days | 109
Previous 7 days | 93
Last 30 days | 538
December so far | 305

### Last 90 days

[Open the 90-day chart](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/mobile/orbit.png)

![One ray per day, clockwise from the top](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/orbit.png?v=202612211546)

**801 contributions** on **53 days**. Longer rays represent more activity.

Updated 21 Dec 2026 at 15:46 IST. Checked hourly. The latest day may be incomplete.
<!-- activity:end -->

[Daily counts and monthly totals](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/ACTIVITY.md) · [Refresh history](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/actions/workflows/update-contributions.yml)

## Lens of Uday

![A road, fields and changing skies in Gaddamunugu](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/gallery.jpg)

I photograph the changing light over Gaddamunugu, India. For [Lens of Uday](https://github.com/Udaykiranjammula-alpha/lens_of_uday), I built a Three.js gallery that keeps the photographs, fonts and rendering library together. The main collection still works without a connection to the live photo feed.

## Get in touch

If you’re hiring an intern or testing a model on unusual hardware, I’d love to hear what you’re building. Tell me which device you’re using and where it starts to struggle.

[2500031243@kluniversity.in](mailto:2500031243@kluniversity.in) · [Technical notes](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md) · [Portrait](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/mobile/portrait.jpg)
