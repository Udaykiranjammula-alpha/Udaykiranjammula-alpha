![Jammula Uday Kiran — ivory dot portrait on black](assets/jammula-uday-kiran.png)

I’m **Jammula Uday Kiran**, a computer science student at KL University. I like finding out what I can get small machines to do. I work with embedded C, on-device AI and file analysis.

[Email me](mailto:2500031243@kluniversity.in) · [Browse my repositories](https://github.com/Udaykiranjammula-alpha?tab=repositories)

## Selected work

[![Uday AI — local inference](assets/uday-ai.svg)](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server)

I turned a Redmi 7A with 2 GB of RAM into a language model server. I type a prompt on my laptop, and the phone generates the reply over local Wi-Fi.

<details>
<summary>What fits in 2 GB of RAM?</summary>

I run Qwen2.5 0.5B Instruct in Termux with llama.cpp. The Q2_K model leaves room for the conversation history, which grows with each turn.

</details>

[Explore Uday AI ↗](https://github.com/Udaykiranjammula-alpha/uday-ai-local-server)

[![ESP32 distributed inference — embedded ai](assets/esp32.svg)](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator)

I split a neural network across two ESP32 boards to measure when sending data over the radio costs more time than doing the math locally.

<details>
<summary>How do I separate radio time from compute time?</summary>

I time each stage of the INT8 calculation in microseconds. Comparing the sum of those timings with the full round trip shows how much time goes into ESP-NOW transfers and coordination.

</details>

[Explore ESP32 distributed inference ↗](https://github.com/Udaykiranjammula-alpha/esp32-distributed-ml-accelerator)

[![FileDNA — file analysis](assets/filedna.svg)](https://github.com/Udaykiranjammula-alpha/file-dna)

I built FileDNA for Windows and Android to inspect files, compare their contents and find duplicates, even when their names differ.

<details>
<summary>What does the byte pattern tell me?</summary>

The density view shows how the mix of bytes changes across a file. Entropy helps me spot regions worth inspecting. To check for duplicates, I compare file contents directly.

</details>

[Explore FileDNA ↗](https://github.com/Udaykiranjammula-alpha/file-dna)

## More projects

- [Student Grievance Portal](https://github.com/Udaykiranjammula-alpha/STUDENT-GRIEVANCE-REDRESSAL-SYSTEM-SGRS-using-python) · A Python workflow for filing, tracking and resolving campus complaints.
- [Banking & Loan Engine](https://github.com/Udaykiranjammula-alpha/Banking-Loan-Management-System-using-c) · Account balances, interest and repayment schedules in C.

---

**Open to systems engineering internships and collaboration.**  
[2500031243@kluniversity.in](mailto:2500031243@kluniversity.in)
