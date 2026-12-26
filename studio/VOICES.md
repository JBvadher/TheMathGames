# One spoken tip at a time

Each lesson has a short, optional English tip. The text in [coach.js](../coach.js) doubles as the transcript. The player requests one local MP3 after a deliberate Listen action. There is no microphone, speech API, background score or automatic next clip. The explanation remains readable when audio fails.

[lessonAudio.js](../lessonAudio.js) pauses, detaches the source and resets the element on exit or loss of focus. A delayed play promise cannot take over a later clip. Compatible tabs coordinate through BroadcastChannel. The controls allow pause, resume, stop, speed selection and a persistent silent mode.

## Regenerating clips

We used the synthetic af_heart voice from [Kokoro 82M](https://huggingface.co/hexgrad/Kokoro-82M) with the [Kokoro ONNX v1.0 release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0). The model card lists Apache 2.0 for its weights. Only the rendered clips are needed by the browser.

Place kokoro-v1.0.int8.onnx and voices-v1.0.bin in the ignored .tmp/speech directory. The optional local production environment uses Python 3.12.

```sh
uv venv --python 3.12 .tmp/speech/.venv
uv pip install --python .tmp/speech/.venv/bin/python kokoro-onnx==0.6.1 lameenc==1.9.0
.tmp/speech/.venv/bin/python studio/coach.py .tmp/speech
```

Existing clips are skipped. After editing a tip, move the corresponding assets/coach/chapter-part.mp3 aside before rendering. Append a chapter number to the last command to restrict rendering. Verify pronunciation against the transcript. Run the audio suite with `node tests/lessonAudio.mjs`. Its player tests run muted and its decoder checks for a signal. Human listening is still needed to evaluate delivery.
