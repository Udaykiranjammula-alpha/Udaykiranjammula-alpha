![Jammula Uday Kiran](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/portrait.jpg)

# Jammula Uday Kiran

**Computer Science · KL University · Guntur, India**

I write software for small machines. I’ve split a neural network between two ESP32s, turned an old phone into an AI server and built a tool that looks inside files.

[Portrait](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/mobile/portrait.jpg) · [Email me](mailto:2500031243@kluniversity.in) · [Projects](https://github.com/Udaykiranjammula-alpha?tab=repositories) · [Illustrated challenges](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/EXHIBIT.md)

## GitHub activity

<!-- activity:start -->
**827 contributions** · **41-day streak**

### Last four weeks

From | 7 days | Total
---|---|---:
24 Nov | `██▓▓▓▓▓` | 157
01 Dec | `▓▓█▓▓▓▓` | 103
08 Dec | `▓▓▓▓▓▓█` | 93
15 Dec | `█▓▓▓▓▓▓` | 106

One square per day, left to right. `·` 0 · `░` 1–4 · `▒` 5–9 · `▓` 10–19 · `█` 20+

[Open the full 365-day heatmap](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/mobile/activity.png)

![365-day contribution heatmap](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/activity.png?v=202612211528)

Last 365 days | Count
---|---:
Active days | 64
Longest streak | 41 days
Highest day · 25 Nov | 49
Last 7 days | 106
Previous 7 days | 93
Last 30 days | 535
December so far | 302

### Last 90 days

[Open the 90-day chart](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/mobile/orbit.png)

![One ray per day, clockwise from the top](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/orbit.png?v=202612211528)

**798 contributions** on **53 days**. Longer rays represent more activity.

Updated 21 Dec 2026 at 15:28 IST. Checked hourly. The latest day may be incomplete.
<!-- activity:end -->

[Daily counts and monthly totals](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/ACTIVITY.md) · [Refresh history](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/actions/workflows/update-contributions.yml)

## Selected engineering

![Two ESP32 boards exchanging data](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/chips.jpg)

### 01 · Distributed inference on ESP32

**One board finished first.** I split a hidden layer of 16 neurons between two ESP32s. Each handled eight neurons quickly, but getting the second result back over ESP-NOW took longer than running the full model locally.

Measurement | Time
---|---:
Full model on one board | 22 µs
Local half of the hidden layer | 9 µs
Remote half of the hidden layer | 13 µs
Round trip including remote work | 3,754 µs

There was time for **170 complete local runs** while the first board waited for the reply. I’d test batching several inputs per transmission next.

[Source code](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator) · [Benchmark log](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/main/benchmarks/benchmark-results.md) · [Timing animation](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/assets/race.svg)

---

![On-device language model](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/phone.jpg)

### 02 · Uday AI on a Redmi 7A

I type a prompt on my laptop. A **2 GB Android phone** generates the reply and streams it back over Wi-Fi.

- **Runtime** · Termux and llama.cpp
- **Model** · Qwen2.5 0.5B Instruct, Q2_K
- **Context** · 2,048 tokens
- **Observed process memory** · 450–600 MB

Four threads gave me steadier replies in long sessions. With all eight cores busy, the phone heated up and slowed down.

[Server project](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server) · [Launch script](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server/blob/main/server/start-server.sh) · [Request flow](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/assets/flow.svg)

---

![FileDNA fingerprint illustration](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/files.jpg)

### 03 · FileDNA for Windows and Android

Rename a PDF to `holiday.jpg` and its first five bytes still spell `%PDF-`. I built FileDNA to flag mismatches like this, inspect byte patterns and find identical files across folders.

Format | Opening bytes
---|---
PDF | `25 50 44 46 2D`
JPEG | `FF D8`
PNG | `89 50 4E 47` …

A signature gives me a starting point. To verify a duplicate, I compare the contents byte for byte.

[FileDNA](https://github.com/Udaykiranjammula-alpha/file-dna) · [Inspector screenshot](https://github.com/Udaykiranjammula-alpha/file-dna/blob/main/docs/screenshots/filedna-inspector-forensics.png) · [Inspection code](https://github.com/Udaykiranjammula-alpha/file-dna/blob/main/electron/services/forensic-engine.js)

## Tools I use

- **Embedded** · C, C++, ESP32, INT8 inference, ESP-NOW
- **Local AI** · Android, Termux, Linux, llama.cpp
- **Applications** · Python, TypeScript, React, Electron, SQLite

## Project archive

### One phone, three more experiments

- [Home server](https://github.com/Udaykiranjammula-alpha/Redmi-7A-Turned-Home-Server-AdBlocker) · Network-wide DNS filtering
- [Private vault](https://github.com/Udaykiranjammula-alpha/Redmi-7A-Private-Cloud-Syncthing-Vault) · Peer-to-peer file sync with Syncthing
- [Camera node](https://github.com/Udaykiranjammula-alpha/Redmi-7A-AI-Smart-Security-Camera) · Motion alerts through Telegram

### Desktop, web and campus

- [TITAN](https://github.com/Udaykiranjammula-alpha/titan-monitor-ultimate) · Windows diagnostics and performance monitoring
- [Uday OS](https://github.com/Udaykiranjammula-alpha/uday-os) · A portfolio inside a phone interface
- [Campus portal](https://github.com/Udaykiranjammula-alpha/STUDENT-GRIEVANCE-REDRESSAL-SYSTEM-SGRS-using-python) · Tracking student grievances in Python
- [Loan engine](https://github.com/Udaykiranjammula-alpha/Banking-Loan-Management-System-using-c) · Interest and repayment schedules in C

## Lens of Uday

![A road, fields and changing skies in Gaddamunugu](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/gallery.jpg)

I photograph the changing light over **Gaddamunugu, India**. I built a [Three.js photo archive](https://github.com/Udaykiranjammula-alpha/lens_of_uday) to bring those photographs together.

## Get in touch

I’m open to **systems engineering internships** and collaborations in embedded computing and local AI.

[2500031243@kluniversity.in](mailto:2500031243@kluniversity.in) · [Technical notes](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md)
