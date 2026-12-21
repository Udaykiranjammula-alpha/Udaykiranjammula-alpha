# Jammula Uday Kiran

**Engineering notes** · [Profile](https://github.com/Udaykiranjammula-alpha) · [Activity](ACTIVITY.md) · [Email](mailto:2500031243@kluniversity.in)

[ZOR Sentinel](#zor-sentinel) · [Sorzor](#sorzor) · [Music](#zor-music) · [AI](#zor-ai) · [Amaravati](#zor-amaravati)

[ESP32 timing](#esp32-timing) · [Next experiment](#next-experiment) · [Phone server](#phone-server) · [FileDNA](#filedna) · [Project archive](#project-archive)

## ZOR Sentinel

**When should a CPU spike become a warning?** I keep recording and alerting separate. A two-second spike can help explain a hitch in a game even when it ends too quickly to justify a notification.

### Follow the timer

This example uses simulated readings and the default CPU rule, starting with no active alert or cooldown.

| Time | CPU | What happens |
| --- | ---: | --- |
| 3 s | 90% | Start timing the first peak. |
| 5 s | 61% | Reset after two seconds. |
| 10 s | 90% | Start a fresh timer. |
| 25 s | 90% | Raise a warning after 15 seconds. |
| 28 s | 68% | Resolve the alert and begin cooldown. |

**What if the last reading were 83%?** The warning would stay active. I use a five-point gap between triggering and clearing an alert. This is called hysteresis. After recovery, the rule also waits 120 seconds before it can raise another alert.

[Default thresholds](https://github.com/Udaykiranjammula-alpha/ZOR-SENTINEL/blob/f73d5f0e79f1750cf2010fc6ca21635e2b0bce3f/backend/app/services/diagnostics.py#L17-L23) · [Recovery and cooldown logic](https://github.com/Udaykiranjammula-alpha/ZOR-SENTINEL/blob/f73d5f0e79f1750cf2010fc6ca21635e2b0bce3f/backend/app/services/diagnostics.py#L275-L335)

### How far back can I look?

The Python service streams readings to React over WebSocket. A circular buffer holds 900 one-second samples. SQLite keeps 10-second and one-minute summaries for longer comparisons. If I’m looking for a brief stall, I start with the freshest data because a longer average can hide the peak.

## Sorzor

**Why does the same sound count in one mode and disappear in another?** Wake listening uses a higher threshold than an active conversation. I can test the difference with a short sequence of microphone amplitudes.

Suppose the first four readings are 400, 500, 600 and 500. The estimated background level is 500. The wake threshold is 500 × 2.8, raised to the minimum of **1,600**. The conversation threshold is 500 × 2.1, or **1,050**.

| Mode | Threshold range | Readings required |
| --- | --- | ---: |
| Wake | 1,600–4,200 | 4 |
| Conversation | 950–3,200 | 2 |

Try **1,800 → 1,900 → 1,400 → 2,000** after calibration. Conversation mode detects voice at the second reading. In wake mode the third reading breaks the sequence, so the fourth starts a new count. These values are recorder amplitudes, not decibels.

[Audio monitor](https://github.com/Udaykiranjammula-alpha/sorzor/blob/60662768e47f0152a65659820f4651d78e07c23a/app/src/main/java/com/uday/phoneai/service/VoiceInputHelper.kt#L64-L90) · [Sorzor project](https://github.com/Udaykiranjammula-alpha/sorzor)

### Follow the four readings

The animation continues the example above. After 2,000, the next three readings are 2,100, 1,800 and 2,000. All four exceed 1,600. The earlier isolated peak of 2,200 fails because the next reading is only 540. This demonstrates the speech gate. It cannot tell which words were spoken.

## ZOR Music

**A listening test for the Android player.** These are acceptance criteria for the interface I’m working on.

1. Start a track with synchronized lyrics. Scroll back a few lines and return to the current line. Check that reading an earlier line didn’t seek the audio.
2. Open the library and browse local tracks. Check that the song, position and queue stay intact until you deliberately choose another track.
3. Lock the phone, pause with the media controls and resume. Reopen the lyrics. The highlighted line should follow playback, including the pause.

I’d record the number of taps back to the current lyric and any audible break. Those two measurements catch different problems.

### Which clock should move the lyrics?

In the playback study, three original lines each occupy two seconds of audio. I pause after three seconds and resume two seconds later.

| Real time | Audio position | Highlight |
| --- | --- | --- |
| 0 s | 0 s | Streetlights fade |
| 2 s | 2 s | The river turns |
| 3 s | 3 s | The river turns |
| 5 s | 3 s | The river turns |
| 6 s | 4 s | Morning breaks |

The player’s position determines the line. A second check is to seek backward from five seconds of audio to one. The first line should light up immediately.

## ZOR AI

**A comparison anyone can repeat.** Give two models the same prompt in fresh conversations. Use the same output limit and run the same tests on each answer.

> Write a Python function called `first_alert(samples)`. Each item is an ordered pair of elapsed seconds and CPU usage in percent. Return the first timestamp at which usage has stayed at or above 85% for at least 15 seconds. A reading below 85% resets the timer. Assume the last reading holds until the next sample. Evaluate only at sample times. Return None if there is no alert.

| Samples | Expected result |
| --- | --- |
| `[(0, 85), (15, 85)]` | `15` |
| `[(0, 90), (14, 90)]` | `None` |
| `[(0, 90), (8, 70), (10, 90), (25, 90)]` | `25` |
| `[]` | `None` |

This exercise isolates Sentinel’s initial warning timer. It leaves out recovery and cooldown. Check correctness first, then compare startup delay, generation speed and time to passing code. These are test cases, not model scores.

### Read the race

The animation uses fictional timings to separate startup delay from completion time. Model A streams for four seconds after a one-second wait. Model B streams for two seconds after a two-second wait. B finishes a second earlier. Without output token counts, these durations alone cannot establish tokens per second.

For the coding task, save the first answer from each model and record how many cases it passes. Keep any corrected answers separate so a fast second attempt cannot hide a failed first attempt.

## ZOR Amaravati

**One street, three movement checks.** I use these checks when integrating the city scene with the physics simulation.

- **On foot.** Walk and sprint along the same stretch of pavement. Compare the distance covered in a fixed interval and watch the feet at the curb.
- **In a vehicle.** Drive past the same corner slowly, then at speed. Watch where the visible wall and the collision boundary meet.
- **Getting out.** Park beside a wall and exit. Check that the character lands on open ground, the camera returns to walking height and movement controls respond.

For a failure, I’d save the location, direction of travel and input sequence so I could repeat it after changing the scene.

### Test the other door

The exit diagram is a proposed test, not captured gameplay. I’d check the space occupied by the whole player capsule at each candidate exit. Then I’d check the path from the door to that spot. Testing the endpoint alone could place the player on the far side of a thin wall.

| Parking position | Expected outcome |
| --- | --- |
| Both sides clear | Use the preferred door. |
| One side against a wall | Use the clear side. |
| Both sides blocked | Keep the player in the vehicle and explain why. |
| Open ground beyond a low barrier | Reject a path that crosses the barrier. |

## ESP32 timing

**Question.** How much work can a second board save when the entire network already fits on one ESP32?

I used a 16-input, 16-hidden, 4-output network with INT8 weights and INT32 accumulators. The firmware generates a fixed input so the distributed result and the reference calculation see the same values.

### What happens on the boards

1. The first ESP32 computes hidden neurons 0–7.
2. It starts the turnaround timer, then sends the input vector over ESP-NOW.
3. The second ESP32 computes neurons 8–15 and sends the eight activations back along with its compute time.
4. The first board combines both halves, computes the four outputs and runs the single-board reference.
5. The firmware checks each output against the reference. The recorded run produced `151, 137, 153, 124` and passed the check.

[Coordinator loop](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/9f12e983cb3c81ba383a902309f3eb9dd08c22ed/ESP32_Master/ESP32_Master.ino#L391-L505) · [Worker firmware](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/9f12e983cb3c81ba383a902309f3eb9dd08c22ed/ESP32_Worker/ESP32_Worker.ino) · [Correctness check](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/9f12e983cb3c81ba383a902309f3eb9dd08c22ed/ESP32_Master/ESP32_Master.ino#L304-L326)

### Reading the measurements

| Timer | Recorded value | Scope |
| --- | ---: | --- |
| Single board | 22 µs | Entire reference inference |
| Local hidden layer | 9 µs | Neurons 0–7 |
| Remote hidden layer | 13 µs | Neurons 8–15 |
| Turnaround | 3,754 µs | Send, remote work and wait for the result |
| Output layer | 4 µs | Final four outputs after both halves arrive |

The **13 µs is inside the 3,754 µs interval**. Adding it again would count the same work twice. The coordinator also calls `delay(1)` while waiting, so the turnaround includes time spent waiting for the loop to notice the response.

At 22 µs per reference run, 170 runs would take 3,740 µs, leaving 14 µs. This comparison uses the recorded timings. It does not establish an average over repeated trials.

[Inference benchmark and serial log](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/9f12e983cb3c81ba383a902309f3eb9dd08c22ed/benchmarks/benchmark-results.md) · [Separate matrix multiplication run](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/main/images/benchmark-result.png)

## Replay the timing

Run this snippet in Python 3. It uses one recorded inference, so it reproduces the arithmetic without needing either board.

```python
local_us = 22
turnaround_us = 3754
remote_compute_us = 13

runs, remainder = divmod(turnaround_us, local_us)
outside_compute = turnaround_us - remote_compute_us
print(f"{runs} full local runs, {remainder} µs left")
print(f"{outside_compute} µs outside the worker computation")
```

**Expected output** — 170 full runs with 14 µs left. The remaining 3,741 µs outside the worker computation includes communication and waiting. The log doesn’t separate those costs.

**What if the worker computed its answer instantly?** Holding every other cost fixed, that would save 13 µs out of 3,754 µs, about 0.35%. That’s why my next experiment changes when the boards exchange data.

[Check the original benchmark](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/9f12e983cb3c81ba383a902309f3eb9dd08c22ed/benchmarks/benchmark-results.md) · [Read the next experiment](#next-experiment)

## What would you change first?

The measured round trip was 3,754 µs. Here are three ways to investigate it. Only the original timings were measured. The alternatives below are predictions and proposed tests.

### Faster worker

**At most 13 µs saved under fixed conditions.** Even if the worker returned an answer without spending any time on arithmetic, the rest of the round trip would still take 3,741 µs. I’d leave the math alone for this model.

[Reproduce the calculation](#replay-the-timing) · [Try the wait loop](#wait-loop)

### Wait loop

**This is the first change I’d investigate.** The coordinator calls `delay(1)` while polling. If a reply arrives during a pause, the coordinator may only notice it on the next check.

I’d collect three timestamps on the coordinator’s clock so the boards never need to synchronize clocks.

| Timestamp | Event |
| --- | --- |
| A | Just before sending the request |
| B | Receive callback starts for the matching reply |
| C | Waiting task consumes the reply |

**C − B** isolates the delay between receipt and use. **B − A** still includes transmission, remote computation and callback scheduling. I’d compare polling with a task notification and check both the median and the slowest 1% of replies.

[Read the coordinator loop](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/9f12e983cb3c81ba383a902309f3eb9dd08c22ed/ESP32_Master/ESP32_Master.ino#L410-L458) · [Try batching](#batch-size)

### Batch size

**Batching can improve throughput while making the first result slower.** With a stream of inputs I’d try batches of 1, 2, 4 and 8 where the packet allows it. The first input waits for the others to arrive, so I’d start timing as soon as that input becomes available.

I’d compare completed predictions per second and first-result latency against one board processing the same input stream. A dropped reply counts as a timeout. A wrong answer fails the run.

[Compare the variants](#next-experiment) · [Return to the profile](README.md)

## Next experiment

**Proposed study.** Can a different execution order or a larger batch improve throughput without making the first answer too slow?

The current firmware finishes the local half before it sends anything. I’d first change the order, keeping the model and inputs fixed.

| Variant | What changes |
| --- | --- |
| Single board | Keep the reference computation as the baseline. |
| Current split | Compute locally, send, then wait. |
| Overlapped split | Send first, then compute locally while the worker runs. |
| Batched split | Send multiple inputs per request within the packet size limit. |

For each variant, I’d verify every output, record timeouts separately and measure both first-result latency and completed inputs per second. I’d report the median and 95th percentile across repeated runs.

The recorded local step takes only 9 µs. Even if I could hide every microsecond of it, that would save less than 1% of the measured turnaround. Batching is the more interesting test because it changes how many inputs share a radio exchange.

## Phone server

**Question.** What can a Redmi 7A run while leaving enough memory for Android?

The phone hosts the model, the API and the browser interface. A laptop on the same Wi-Fi network sends the prompt and displays the response. The phone does the inference.

| Setting | Configuration |
| --- | --- |
| Hardware | Redmi 7A, Snapdragon 439, 2 GB RAM |
| Runtime | Termux and llama.cpp |
| Model | Qwen2.5 0.5B Instruct |
| Weight format | GGUF, Q2_K |
| Context | 2,048 tokens |
| Threads | 4 |
| Observed process memory | Approximately 450–600 MB |

Using all eight cores led to thermal throttling in longer sessions. Four threads gave steadier performance on this phone. I’d compare repeated prompts at the same context length and track tokens per second over time before generalizing to other phones.

[Uday AI](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server) · [Defaults in the launch script](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server/blob/bb6058e7ca0a2e0428258c9974f0dca1de28a525/server/start-server.sh#L11-L29) · [Reported observations](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server#15-performance-observations)

## FileDNA

**Question.** How can a file inspector catch misleading extensions without flagging legitimate containers?

The desktop engine reads up to 512 bytes and looks for known signatures at their expected offsets. It then compares the detected format with the extension. Some formats share containers, so a ZIP signature can be consistent with a Word document, a spreadsheet or an Android package.

### Five small tests

These results come from running the desktop engine’s signature and mismatch methods in isolation against synthetic files. Each sample contains only the listed bytes. This checks the decision logic, not full document validity.

| Sample | Bytes in hex | Observed result |
| --- | --- | --- |
| `holiday.jpg` | `25 50 44 46 2D` | PDF signature, mismatch |
| `report.docx` | `50 4B 03 04` | ZIP container, compatible |
| `holiday.png` | `50 4B 03 04` | ZIP container, mismatch |
| `unknown.bin` | `78` | Unknown signature |
| `empty.pdf` | Empty | No bytes to inspect |

The last two cases matter. The engine can return `mismatch: false` when it lacks enough evidence to identify a file. A caller needs to check `detected` before treating that result as a confirmed match.

[FileDNA](https://github.com/Udaykiranjammula-alpha/file-dna) · [Signature reader](https://github.com/Udaykiranjammula-alpha/file-dna/blob/dae12a96b268c2cfb8f2ae2d9a0501db208146ca/electron/services/forensic-engine.js#L133-L190) · [Extension rules](https://github.com/Udaykiranjammula-alpha/file-dna/blob/dae12a96b268c2cfb8f2ae2d9a0501db208146ca/electron/services/forensic-engine.js#L205-L251) · [Inspector screenshot](https://github.com/Udaykiranjammula-alpha/file-dna/blob/main/docs/screenshots/filedna-inspector-forensics.png)

## Redmi home lab

**Three jobs for a phone with 2 GB of RAM.** Each setup has its own definition of a successful recovery. These are proposed checks for the separate projects.

| Project | Test | Evidence to collect |
| --- | --- | --- |
| AdGuard Home | Reconnect a test client and request an uncached domain. | Compare the client response with the phone’s query log. |
| Syncthing | Edit a disposable document on one device while disconnected, then reconnect. | Compare the contents and time until both copies agree. |
| Camera | Trigger a test event before disconnecting, then repeat while offline. | Compare the event and delivery times and record any missing alert. |

I’d also repeat each check with the screen off. If an alert disappears, the event time and the delivery time help distinguish a camera problem from a delivery delay.

[Watch the three setups](motion/lab.gif) · [Project links](#project-archive)

## Project archive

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

## Photography

[**Lens of Uday**](https://github.com/Udaykiranjammula-alpha/lens_of_uday) is a photographic archive of Gaddamunugu. The Three.js gallery keeps the core collection local, so a slow photo feed doesn’t block the exhibition.

### Two ways to handle time

For a gallery, the photographs already on the page matter more than the next feed update. The live section requests recent posts when a visitor approaches it. While the page stays visible, it checks again every five minutes. I keep that work separate from the permanent collection.

For [Last light](motion/dusk.gif), I drew the palms, hills and shoreline as fixed layers. The birds follow a repeating flight path. Thin strokes of reflected light shift at different points in the cycle, so the water moves independently of the sun. The scene is an illustration inspired by the place.

## Contact

I’m interested in embedded software internships and collaborations on local inference, measurement and hardware diagnostics.

[2500031243@kluniversity.in](mailto:2500031243@kluniversity.in) · [Back to the profile](https://github.com/Udaykiranjammula-alpha)
