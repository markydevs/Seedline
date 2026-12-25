# Seedline

Seedline is a browser-based Gen 4 RNG timer and seed checker for Pokémon HeartGold and SoulSilver.

**[Open Seedline](https://markydevs.github.io/Seedline/)**

![Seedline in winter dark mode with six timing cues, the 3DS helper, and both countdowns](assets/screenshots/timer.webp)

## Getting started

1. Open **Setup** and enter your target and console settings.
2. Select **Practice** to hear the cues. On a 3DS, use **Start 3DS Helper** to sync the clock with the timer.
3. Launch the game on the last beep of the first countdown. Press **Continue** on the last beep of the second.
4. Check your seed with **Roamers**, **Chatot**, or **Calls**. If you miss, **Retry timer** waits for you to start again.

Use the season menu to change the scenery, adjust the weather, or switch between light and dark modes.

## Checking a seed

In this example, Raikou on Route 38 and Entei on Route 44 match five possible seeds. Twelve Chatot cries confirm `80090B73`. With two advances from the roamers, you're at **14 of 48** with **34 cries left**.

<p align="center">
  <a href="assets/screenshots/roamers.webp"><img src="assets/screenshots/roamers.webp" width="49%" alt="Johto map showing Raikou on Route 38 and Entei on Route 44"></a>
  <a href="assets/screenshots/chatot.webp"><img src="assets/screenshots/chatot.webp" width="49%" alt="Chatot analyzer matching 12 cries to advances 3–14 on seed 80090B73, with 34 cries left"></a>
</p>

## Local data

Seedline saves settings and attempt history in your browser. Switching browsers or moving the local file may give you separate settings. Record Chatot with your microphone or open an audio file. Seedline processes the audio on your device.

## Project structure

`Seedline.html` contains the app and opens directly in a browser. For GitHub Pages, Jekyll builds `index.html` from that same file and adds the hosted icons, canonical URL, and link preview.

Run the wild encounter regression test with `node tests/wild-offset.test.cjs`.

Seedline is an unofficial fan-made utility and is not affiliated with Nintendo, Game Freak, or The Pokémon Company.
