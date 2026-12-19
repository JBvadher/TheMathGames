# The voices of Moonlight Express

Biscuit uses `am_fenrir`. Mira, the guide and narrator, uses `af_heart`. Both are synthetic English voices from [Kokoro 82M](https://huggingface.co/hexgrad/Kokoro-82M), whose model card lists Apache 2.0 for the weights. We used the [Kokoro ONNX v1.0 release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) for local generation. Only the finished audio ships to players. No recorded student audio, microphone permission, voice cloning, API keys or speech service are involved.

The [original script](../narration.js) has three parts per puzzle. Biscuit delivers a line from [the story](../story.js) and Mira responds with the goal. An optional tip suggests a way to explore. After a solve, Biscuit asks about the result and Mira explains the idea. She also reads the next story clue when one is earned. The exact calculation appears automatically in three steps. Practice rounds rotate through five short opening conversations. The prologue and finale have their own recordings. Four [silent disco exchanges](../discoLines.js) cover the poster, the count, the lights and the reveal. Five [encore exchanges](../encoreLines.js) introduce the late meow, the repeat interval, a new rhythm, a one-second shift and the final comparison. Seven [skatepark exchanges](../skateLines.js) follow Duck from the first crossing through a track rebuild and recap. Two of these play when a prediction misses, with different explanations for a repeated zero and no real zeroes. Nine [rooftop exchanges](../jumpLines.js) cover the photo challenge, the street mistake, two poster choices, the new jump, a hint and two endings. The other 16 bonus games, journal, workshops and optional film remain text-led.

The [extra lessons](../foundations.js) use Mira’s voice for a separate example, a common stumbling block and a deeper insight. The middle tab uses three dedicated polynomial recordings for the firefly, factor pairs and arch controls. Three more [linear equation activities](../lineLab.js) use dedicated recordings for the drinks, backpacks and scooter fares. Other puzzles reuse their guide clips. The exact steps and Duck’s challenges are written. In two practice routes, Biscuit and Mira also introduce the silent disco or the vault over three rounds.

The game requests MP3s from the same GitHub Pages site only when sound is on. Each file contains a single scene. The player can pause or repeat it. Muting clears the active track. Network failure leaves all instructions readable and playable.

## Recreating the voice tracks

This is optional production tooling. The web game has no Python dependency. Place `kokoro-v1.0.int8.onnx` and `voices-v1.0.bin` from the release above in the ignored `.tmp/speech` folder. The build used Python 3.12.

```sh
uv venv --python 3.12 .tmp/speech/.venv
uv pip install --python .tmp/speech/.venv/bin/python kokoro-onnx==0.6.1 lameenc==1.9.0
.tmp/speech/.venv/bin/python studio/voices.py .tmp/speech
node tests/audio.mjs
```

Append individual names such as `guide-0 maths-12` to the Python command to replace only those clips. Puzzle numbers begin at zero. Check pronunciation after any change. The decoder test verifies that all 254 recordings contain an audible signal and have reasonable durations. It cannot evaluate the words or teaching quality.
