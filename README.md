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

If you skipped ahead, record eight consecutive cries when you have room. Seedline searches up to 1,500 advances ahead. Check the pitch list for inferred cries and confirm that the last matched cry was your final switch.

## Day Care eggs (HGSS)

Choose **Setup → Egg · Day Care**. Deposit compatible parents without held items, first A and then B. The search uses your selected game date and in-game second. If you consistently hit odd or even delays, choose that parity under **Search settings**.

1. **First egg** — Save before an egg is waiting. Choose the offspring, nature, ability and gender. Enter both IDs for shiny searches or different-language parents. Select **Find first egg**, then **Save hunt**. Hit the seed and verify it promptly. Chatot and Irwin track the field RNG separately from egg generation. Avoid Joey calls and incoming calls. Bike until the first egg is ready and save facing the Day-Care Man. Test-hatch it to check the traits, then reset without saving.
2. **Pickup IVs** — With that same egg waiting, select **Set up pickup**. Enter parent IVs in deposit order. Leave unknown parent IVs blank and clear any target IV you don't care about. Select **Find pickup seed** and **Save hunt**. Hit this second seed and check your current advance. Stop at the displayed pickup advance and take the egg immediately. NPC movement may shift the pickup. If the IVs miss, reset without saving to retry.

Scyther and Larvitar have presets. **Custom** uses the offspring's gender ratio and ability slot for ordinary, fixed-species eggs. The first stage targets egg advance 0. Held-item effects and split-species eggs are unsupported. Plan egg moves through the parents in game.

## Local data

Seedline saves settings and attempt history in your browser. Switching browsers or moving the local file may give you separate settings. Record Chatot with your microphone or open an audio file. Seedline processes the audio on your device.

## Project structure

`Seedline.html` contains the app and opens directly in a browser. For GitHub Pages, Jekyll builds `index.html` from that same file and adds the hosted icons, canonical URL, and link preview.

Run the regression tests with `node tests/wild-offset.test.cjs`, `node tests/chatot-recovery.test.cjs` and `node tests/egg.test.cjs`.

Seedline is an unofficial fan-made utility and is not affiliated with Nintendo, Game Freak, or The Pokémon Company.
