# Seedline

A browser-based Gen 4 RNG timer and seed verification tool for Pokémon HeartGold and SoulSilver.

**[Open Seedline](https://markydevs.github.io/Seedline/)**

## Getting started

1. Open **Setup** to enter your hunt and console settings.
2. Use **Practice** to preview the cues. For a 3DS, start the helper when you're ready to sync the clock.
3. Use **Chatot**, **Roamers**, or **Calls** to check your attempt. **Retry timer** returns to the setup screen without starting a countdown.

Click the season button to change the theme, season, or weather.

## Local data

Settings and attempt history are stored in the browser. Opening the file in another browser or moving it to a new path may give you separate settings. Chatot audio is processed locally. You can record with microphone permission or open an existing recording.

## Project structure

`Seedline.html` contains the app and opens directly in a browser. For GitHub Pages, Jekyll builds `index.html` from that same file and adds the hosted icons, canonical URL, and link preview.

Run the wild encounter regression test with `node tests/wild-offset.test.cjs`.

Seedline is an unofficial fan-made utility and is not affiliated with Nintendo, Game Freak, or The Pokémon Company.
