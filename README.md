<img src="edition/cover.webp" width="100%" alt="Jammula Uday Kiran · Computer science at KL University, India. Embedded systems, local AI and file analysis. C, C++, Python, TypeScript and Linux.">

<a href="https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator#benchmark-results"><img src="edition/radio.webp" width="100%" alt="ESP32 benchmark. One board ran inference in 22 µs. The wireless round trip including remote computation took 3,754 µs. Open the results."></a>

<a href="https://github.com/Udaykiranjammula-alpha/uday-ai-local-server"><img src="edition/pocket.webp" width="100%" alt="Uday AI. A Redmi 7A serves Qwen on 2 GB of RAM. Four threads gave steadier performance than eight. Open the server project."></a>

<a href="https://github.com/Udaykiranjammula-alpha/file-dna"><img src="edition/filedna.webp" width="100%" alt="FileDNA for Windows and Android. A PDF starts with 25 50 44 46 2D, even if renamed to holiday.jpg. Explore the project."></a>

<img src="edition/index.webp" width="100%" alt="Project archive — seven more projects">

<a href="https://github.com/Udaykiranjammula-alpha/Redmi-7A-Turned-Home-Server-AdBlocker"><img src="edition/work0.webp" width="100%" alt="Home server — Network-wide DNS filtering on a Redmi 7A"></a>

<a href="https://github.com/Udaykiranjammula-alpha/Redmi-7A-Private-Cloud-Syncthing-Vault"><img src="edition/work1.webp" width="100%" alt="Private vault — Peer-to-peer file sync with Syncthing"></a>

<a href="https://github.com/Udaykiranjammula-alpha/Redmi-7A-AI-Smart-Security-Camera"><img src="edition/work2.webp" width="100%" alt="Camera node — Phone camera with Telegram alerts"></a>

<a href="https://github.com/Udaykiranjammula-alpha/titan-monitor-ultimate"><img src="edition/work3.webp" width="100%" alt="TITAN — Windows hardware diagnostics"></a>

<a href="https://github.com/Udaykiranjammula-alpha/uday-os"><img src="edition/work4.webp" width="100%" alt="Uday OS — An interactive portfolio inside a phone UI"></a>

<a href="https://github.com/Udaykiranjammula-alpha/STUDENT-GRIEVANCE-REDRESSAL-SYSTEM-SGRS-using-python"><img src="edition/work5.webp" width="100%" alt="Campus portal — Student grievance tracking in Python"></a>

<a href="https://github.com/Udaykiranjammula-alpha/Banking-Loan-Management-System-using-c"><img src="edition/work6.webp" width="100%" alt="Loan engine — Interest and repayment schedules in C"></a>

<a href="https://github.com/Udaykiranjammula-alpha/lens_of_uday"><img src="edition/lens.webp" width="100%" alt="Lens of Uday. My photographs of Gaddamunugu, India. View the Three.js archive."></a>

<a href="mailto:2500031243@kluniversity.in"><img src="edition/contact.webp" width="100%" alt="Open to systems engineering internships and embedded AI collaborations. Email 2500031243@kluniversity.in."></a>

<details>
<summary><strong>Text edition · Technical notes, results and links</strong></summary>

I’m **Jammula Uday Kiran**, a computer science student at **KL University** in India. I gave a neural network a second processor and watched it slow down. I gave an old phone a language model and got a working server. Those are my favorite kinds of experiments.

## Engineering

### 01  /  Can two ESP32s beat one?

I split sixteen hidden neurons evenly between two boards. Each board had just eight neurons to compute. The catch was getting the results back in time.

| What I timed | Elapsed |
| --- | ---: |
| Full inference on one board | **22 µs** |
| Eight neurons on the remote board | 13 µs |
| Radio round trip including remote work | **3,754 µs** |

The round trip alone took **about 171 times as long** as running the whole network locally. On this model, I’d keep the math on one chip.

**Inside the experiment · C++ and ESP-NOW**

I used a 16 → 16 → 4 network with INT8 weights and INT32 accumulators. The first board computes neurons 0–7 while the second computes 8–15. The first board needs both halves before it can finish the output layer.

The 13 µs worker measurement is already part of the 3,754 µs round trip. My next test would batch several inputs per transmission and measure throughput separately from response time.

[Read the benchmarks ↗](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator#benchmark-results) · [Original test output](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/HEAD/images/benchmark-result.png)

---

### 02  /  A second life for a Redmi 7A

I type a question into a browser on my laptop. A **Redmi 7A with 2 GB of RAM** generates the answer and sends it back across the room over Wi-Fi.

The most useful setting turned out to be the thread count. Using all eight cores heated up the phone and slowed longer sessions. **Four threads** gave me steadier performance.

**Inside the phone · Termux, llama.cpp and Qwen**

I ran Qwen2.5 0.5B Instruct with Q2_K quantization. With a 2,048-token context, I observed roughly 450–600 MB of total process memory. The phone serves both the browser interface and the inference API.

[Open Uday AI ↗](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server) · [Performance notes](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server#15-performance-observations)

---

### 03  /  What survives a rename?

A PDF renamed to `holiday.jpg` still carries its original bytes. I built **FileDNA** for Windows and Android to look past the filename, flag mismatched formats and find exact copies across folders.

**Inside a file · signatures, density and duplicates**

A PDF typically begins with `25 50 44 46 2D`, the bytes for `%PDF-`. A JPEG starts with `FF D8`. A mismatch gives me a reason to inspect the file in hex.

The density view shows where the byte distribution changes. For duplicate detection, I care about a different question entirely — are the contents identical, byte for byte?

[Explore FileDNA ↗](https://github.com/Udaykiranjammula-alpha/file-dna) · [Releases](https://github.com/Udaykiranjammula-alpha/file-dna/releases)

## Project archive

**One phone, three more experiments**

I kept coming back to the Redmi 7A. A battery, a camera and a Wi-Fi radio make a surprisingly versatile home lab.

- [Home server](https://github.com/Udaykiranjammula-alpha/Redmi-7A-Turned-Home-Server-AdBlocker) — Filter DNS requests for devices on a home network.
- [Private vault](https://github.com/Udaykiranjammula-alpha/Redmi-7A-Private-Cloud-Syncthing-Vault) — Keep folders in sync between devices with Syncthing.
- [Camera node](https://github.com/Udaykiranjammula-alpha/Redmi-7A-AI-Smart-Security-Camera) — Turn the phone’s camera into a motion alert system.

**Desktop, web and campus**

| Project | What I built |
| --- | --- |
| [TITAN](https://github.com/Udaykiranjammula-alpha/titan-monitor-ultimate) | Local Windows hardware diagnostics with Electron, React and SQLite |
| [Uday OS](https://github.com/Udaykiranjammula-alpha/uday-os) | An interactive portfolio presented as a phone interface |
| [Campus portal](https://github.com/Udaykiranjammula-alpha/STUDENT-GRIEVANCE-REDRESSAL-SYSTEM-SGRS-using-python) | A Python workflow for tracking student grievances |
| [Loan engine](https://github.com/Udaykiranjammula-alpha/Banking-Loan-Management-System-using-c) | Interest and repayment calculations in C |

[Browse all repositories ↗](https://github.com/Udaykiranjammula-alpha?tab=repositories)

## Photography

**Lens of Uday**  ·  Gaddamunugu, India

Three skies over Gaddamunugu. I built a [photographic archive](https://github.com/Udaykiranjammula-alpha/lens_of_uday) with a Three.js gallery so you can walk through the collection.

## Contact

I’m open to **systems engineering internships** and collaborations in embedded computing and local AI. If you’re running a model on unusual hardware, I’d love to hear what you got working.

[2500031243@kluniversity.in](mailto:2500031243@kluniversity.in) · [Back to engineering ↑](#engineering)

</details>

![A red sun over waves of ink](assets/horizon.svg)
