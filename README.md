<img src="edition/cover.webp" width="100%" alt="Jammula Uday Kiran · Computer science at KL University, India. Three experiments in embedded AI, local inference and file analysis.">

**[Text edition](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md)** · [Projects](https://github.com/Udaykiranjammula-alpha?tab=repositories) · [Email](mailto:2500031243@kluniversity.in)

<a href="https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator"><img src="edition/radio.webp" width="100%" alt="Which runs a 16-neuron hidden layer faster? A. One ESP32. B. Two ESP32s connected by radio."></a>

<details>
<summary><strong>01 · Reveal the timing result</strong></summary>

**A · One ESP32.** The whole network ran in 22 µs. The radio round trip alone, including the second board’s computation, took 3,754 µs.

![170 full runs fit inside the radio round trip, with 14 microseconds left.](assets/race.svg)

[Read the inference log](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/main/benchmarks/benchmark-results.md) · [See a separate matrix test](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator/blob/main/images/benchmark-result.png)

</details>

<a href="https://github.com/Udaykiranjammula-alpha/uday-ai-local-server"><img src="edition/pocket.webp" width="100%" alt="Which gave steadier long sessions on my Redmi 7A? A. Eight threads. B. Four threads."></a>

<details>
<summary><strong>02 · Reveal the phone settings</strong></summary>

**B · Four threads.** Running all eight heated up my Redmi 7A. With four, the phone sustained steadier replies. I used Qwen2.5 0.5B Instruct with a 2,048-token context.

![The laptop sends a prompt over Wi-Fi and the phone streams tokens back.](assets/flow.svg)

[Inspect the launch script](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server/blob/main/server/start-server.sh) · [Memory and temperature notes](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server#15-performance-observations)

</details>

<a href="https://github.com/Udaykiranjammula-alpha/file-dna"><img src="edition/filedna.webp" width="100%" alt="holiday.jpg starts with 25 50 44 46 2D. Does that suggest A. JPEG or B. a PDF header?"></a>

<details>
<summary><strong>03 · Decode the header</strong></summary>

**B · A PDF header.** Those bytes spell `%PDF-`. The extension and signature disagree. The header alone cannot prove that the rest of the file is valid.

![Three file signatures in hex for PDF, PNG and JPEG.](assets/bytes.svg)

[View the FileDNA inspector](https://github.com/Udaykiranjammula-alpha/file-dna/blob/main/docs/screenshots/filedna-inspector-forensics.png) · [Read the inspection code](https://github.com/Udaykiranjammula-alpha/file-dna/blob/main/electron/services/forensic-engine.js)

</details>

[![GitHub contribution heatmap for the last 365 days. Open daily counts, monthly totals and streaks.](assets/activity.svg)](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/ACTIVITY.md)

**[Monthly totals and daily counts](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/ACTIVITY.md)** · [Refresh history](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/actions/workflows/update-contributions.yml)

[![90 days of GitHub contributions. One ray per day, clockwise from the top. Longer rays mean more contributions.](assets/orbit.svg)](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/data/contributions.json)

<img src="edition/index.webp" width="100%" alt="Project archive — seven more projects">

<a href="https://github.com/Udaykiranjammula-alpha/Redmi-7A-Turned-Home-Server-AdBlocker"><img src="edition/work0.webp" width="100%" alt="Home server — Network-wide DNS filtering on a Redmi 7A"></a>

<a href="https://github.com/Udaykiranjammula-alpha/Redmi-7A-Private-Cloud-Syncthing-Vault"><img src="edition/work1.webp" width="100%" alt="Private vault — Peer-to-peer file sync with Syncthing"></a>

<a href="https://github.com/Udaykiranjammula-alpha/Redmi-7A-AI-Smart-Security-Camera"><img src="edition/work2.webp" width="100%" alt="Camera node — Phone camera with Telegram alerts"></a>

<a href="https://github.com/Udaykiranjammula-alpha/titan-monitor-ultimate"><img src="edition/work3.webp" width="100%" alt="TITAN — Windows hardware diagnostics"></a>

<a href="https://github.com/Udaykiranjammula-alpha/uday-os"><img src="edition/work4.webp" width="100%" alt="Uday OS — An interactive portfolio inside a phone UI"></a>

<a href="https://github.com/Udaykiranjammula-alpha/STUDENT-GRIEVANCE-REDRESSAL-SYSTEM-SGRS-using-python"><img src="edition/work5.webp" width="100%" alt="Campus portal — Student grievance tracking in Python"></a>

<a href="https://github.com/Udaykiranjammula-alpha/Banking-Loan-Management-System-using-c"><img src="edition/work6.webp" width="100%" alt="Loan engine — Interest and repayment schedules in C"></a>

<a href="https://github.com/Udaykiranjammula-alpha/lens_of_uday"><img src="edition/lens.webp" width="100%" alt="Lens of Uday. Road, sunset, fields and storm clouds in Gaddamunugu, India. View the Three.js archive."></a>

<a href="mailto:2500031243@kluniversity.in"><img src="edition/contact.webp" width="100%" alt="Open to systems engineering internships and embedded AI collaborations. Email 2500031243@kluniversity.in."></a>

[2500031243@kluniversity.in](mailto:2500031243@kluniversity.in) · [Technical notes](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/NOTES.md)

![A red sun over waves of ink](assets/horizon.svg)
