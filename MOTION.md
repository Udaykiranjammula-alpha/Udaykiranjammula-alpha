![A film reel turns beside the title In Motion](motion/reel.gif)

# Jammula Uday Kiran · In Motion

[Profile](README.md) · [Text edition](NOTES.md) · [Project illustrations](ZOR.md)

## Four Forms

![Five nested rings turn between the Z and R](motion/kinetic.gif)

**[Watch Four Forms](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/forms.mp4)** · [MP4 on GitHub](motion/forms.mp4) · 24 seconds · Stereo

How far can I bend a circle before you stop reading it as an O? Each study has eight beats to answer.

| Start | Look for |
| --- | --- |
| [00:00 · Iris](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/forms.mp4#t=0) | Forty-eight hoops turn in sequence. Follow the six red ones to see the pattern travel around the rim. |
| [00:06 · Helix](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/forms.mp4#t=6) | A red strand winds between two silver ones. A small bead moves along it as the braid turns. |
| [00:12 · Trefoil](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/forms.mp4#t=12) | Twelve strands follow a single knot. Watch the opening disappear when the knot turns edge-on. |
| [00:18 · Orbit](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/forms.mp4#t=18) | Five rings tilt around a fixed center. Follow two neighboring beads and they travel in opposite directions. |

### Inside the renderer

The [C++ renderer](scripts/forms/forms.cpp) builds a mesh for every frame. At each pixel, a depth buffer decides which strand passes in front. The bright lines on the chrome come from calculating where the surface would reflect a studio light.

The [score](scripts/forms/score.cjs) places each chord change on a cut. A short delay sends a quieter copy of each note to the opposite ear. The last shot loops back to its starting angle in six seconds, so it doubles as the wordmark above.

To reproduce the [render](scripts/forms/render.sh), install g++, Node.js, FFmpeg with drawtext and libx264, fontconfig, Playfair Display and DejaVu Sans Mono. Run `bash scripts/forms/render.sh` from the repository root. It writes a 1080p master, the 720p web copy and the looping wordmark.

## Signal

**[Play the film with sound](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/motion/signal.mp4)** · [MP4 on GitHub](motion/signal.mp4) · 30 seconds

A red pulse moves through four things I work with. A clock measures it, a chip carries it, a microphone hears it and a street turns it into light.

### Silent edition

Open a scene to watch it loop. The first two links below use the engineering diagrams to explain the measurements in the film. The last three are animated cuts.

| Start | Scene |
| --- | --- |
| 00:00 | [Time](motion/dial.gif) · A single ESP32 runs the model in 22 microseconds. |
| 00:06 | [Compute](motion/radio.gif) · The reply takes 3,754 microseconds. That interval fits 170 complete local runs. |
| 00:12 | [Resonance](motion/resonance.gif) · Four readings above the threshold open Sorzor’s speech gate. |
| 00:18 | [The Avenue](motion/avenue.gif) · Street lamps pass on a drive into an imagined Amaravati at dusk. |
| 00:24 | [Signature](motion/signature.gif) · The pulse runs below my name and around the aperture. |

The voice and street scenes are illustrations. The chip is an exploded diagram drawn for the film. The timings come from [one recorded benchmark](NOTES.md#esp32-timing).

### How the film was made

Each scene lasts six seconds. The score runs at 80 beats per minute, so every cut lands on an eight-beat boundary. A low pulse marks the clock, short bell tones build up during the voice and street scenes, and the last chord fades under the portrait.

[Scene and score source](scripts/signal.cjs) · [Video export](scripts/film.sh) · [Silent loop export](scripts/cuts.sh)

To render locally, use Node.js with `@napi-rs/canvas@0.1.100`, FFmpeg with libx264, Playfair Display Italic and DejaVu Sans Mono. From the repository root run `bash scripts/film.sh Signal.mp4` for the master and web copy, then `bash scripts/cuts.sh` for the GIFs. These commands replace the corresponding rendered files in `motion/`.

## Animation index

Open any title for an individual loop.

## On the bench

**Animated covers** · [The cost of radio](mobile/chips.gif) · [Pocket server](mobile/phone.gif) · [FileDNA](mobile/files.gif)

**Still images** · [ESP32](mobile/chips.jpg) · [Phone](mobile/phone.jpg) · [Fingerprint](mobile/files.jpg) · [Animation code](scripts/bench/animate.cpp)

| Film | What to watch |
| --- | --- |
| [01 · One reply](motion/dial.gif) | Every mark is 22 µs. The dial fills before the reply arrives. |
| [02 · Across the radio](motion/radio.gif) | Follow the input out and eight activations back. |
| [03 · Pocket server](motion/phone.gif) | The browser sends a prompt. The phone generates tokens. |
| [04 · Borrowed name](motion/header.gif) | Read the first five bytes of a PDF renamed as a JPEG. |
| [05 · Three lives](motion/lab.gif) | One Redmi, three separate home lab projects. |

[Reproduce the timing](NOTES.md#replay-the-timing) · [Compare file signatures](NOTES.md#filedna) · [Test the home lab](NOTES.md#redmi-home-lab)

## ZOR

The opening mark leads into five illustrated studies. The timing examples use simulated data. The street scene illustrates a proposed movement test.

| Film | What to watch |
| --- | --- |
| [06 · Orbit](motion/zor.gif) | Follow the red light around the letter O. |
| [07 · Two peaks](motion/sentinel.gif) | The height matches. The duration changes. |
| [08 · Four in a row](motion/wake.gif) | One quiet reading resets the counter. |
| [09 · The pause](motion/vinyl.gif) | The lyric waits for the record to turn again. |
| [10 · First word](motion/arena.gif) | The model that starts later finishes earlier. |
| [11 · The other door](motion/curb.gif) | A wall blocks the preferred exit. |

[Open the ZOR gallery](ZOR.md) · [Read the test cases](NOTES.md#zor-sentinel)

## Time and place

[12 · Twelve weeks](motion/weeks.gif) moves across 84 days of my GitHub activity. Each column covers seven days. [Read the daily counts](ACTIVITY.md#daily-counts).

[13 · Last light](motion/dusk.gif) closes the collection with an illustrated landscape inspired by Gaddamunugu. Watch the birds, the sun and the reflection move at different speeds. [See the photography project](https://github.com/Udaykiranjammula-alpha/lens_of_uday).

[Opening reel](motion/reel.gif) · [Animation source](scripts/motion.mjs) · [Back to the profile](README.md)
