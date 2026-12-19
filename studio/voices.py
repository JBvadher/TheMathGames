"""Render the optional English voice tracks locally. See VOICES.md."""
import json
import subprocess
from pathlib import Path
import sys
import numpy as np
import lameenc
import onnxruntime as ort
from kokoro_onnx import Kokoro

root = Path(__file__).resolve().parents[1]
model = Path(sys.argv[1])
out = root / 'assets' / 'voice'
out.mkdir(exist_ok=True)
script = """
import {tracks,opening,duckStories,labTips,practiceChats} from './narration.js'
import {jumpLines} from './jumpLines.js'
import {lineTips} from './lineLab.js'
import {skateLines} from './skateLines.js'
import {encoreLines} from './encoreLines.js'
import {discoLines} from './discoLines.js'
import {foundations} from './foundations.js'
import {stops,ending} from './story.js'
console.log(JSON.stringify({tracks,opening,duckStories,labTips,practiceChats,stops,ending,foundations,discoLines,encoreLines,skateLines,jumpLines,lineTips}))
"""
book = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', script], cwd=root))
options = ort.SessionOptions()
options.intra_op_num_threads = 2
session = ort.InferenceSession(str(model / 'kokoro-v1.0.int8.onnx'), options, providers=['CPUExecutionProvider'])
voice = Kokoro.from_session(session, str(model / 'voices-v1.0.bin'))
guide, biscuit = 'af_heart', 'am_fenrir'

def render(name, *lines):
    file = out / (name + '.mp3')
    if len(sys.argv) > 2 and name not in sys.argv[2:]:
        return
    clips = []
    for actor, text in lines:
        text = text.replace('ROW 4', 'row four').replace('DENIED', 'Denied').replace('APPROVED', 'Approved').replace('HOLIDAY REQUESTS', 'Holiday requests')
        text = text.replace('laddus', 'luh doos').replace('laddu', 'luh doo')
        signal, rate = voice.create(text, voice=actor, speed=0.97 if actor == guide else 1.0, lang='en-us')
        assert rate == 24000 and np.isfinite(signal).all() and np.max(abs(signal)) > .01
        clips += [signal, np.zeros(7200)]
    samples = np.concatenate(clips)
    gain = min(.9 / np.max(abs(samples)), .105 / np.sqrt(np.mean(samples**2)))
    enc = lameenc.Encoder()
    enc.set_bit_rate(56)
    enc.set_in_sample_rate(rate)
    enc.set_channels(1)
    enc.set_quality(2)
    data = enc.encode((samples * gain * 32767).astype('<i2').tobytes()) + enc.flush()
    file.write_bytes(data)
    print(name, round(len(samples) / rate, 1), len(data), flush=True)

render('intro', (guide, book['opening']))
render('ending', (guide, book['ending']))
for i, (line, reply) in enumerate(book['practiceChats']):
    render(f'practice-{i}', (biscuit, line), (guide, reply))
for i, (goal, tip, maths, question) in enumerate(book['tracks']):
    stop = book['stops'][i // 3]
    render(f'story-{i}', (biscuit, stop[2 + i % 3]), (guide, goal))
    render(f'guide-{i}', (guide, tip))
    result = [(biscuit, question), (guide, maths)]
    if i % 3 == 2:
        result.append((guide, stop[5]))
    render(f'maths-{i}', *result)

for i, (hook, basic, bridge, stretch) in enumerate(book['foundations']):
    render(f'basics-{i}', (guide, basic), (guide, bridge))
    render(f'deeper-{i}', (guide, stretch))

for i, scenes in book['duckStories'].items():
    for j, (line, reply, payoff) in enumerate(scenes):
        render(f'practice-duck-{i}-{j}', (biscuit, line), (guide, reply))

for i, (line, reply) in enumerate(book['discoLines']):
    render(f'disco-{i}', (biscuit, line), (guide, reply))

for i, (line, reply) in enumerate(book['encoreLines']):
    render(f'encore-{i}', (biscuit, line), (guide, reply))

for i, tip in {**book['labTips'], **book['lineTips']}.items():
    render(f'lab-{i}', (guide, tip))

for i, (line, reply) in enumerate(book['skateLines']):
    render(f'skate-{i}', (biscuit, line), (guide, reply))

for i, (line, reply) in enumerate(book['jumpLines']):
    render(f'jump-{i}', (biscuit, line), (guide, reply))
