"""Render the short, optional coaching clips locally with Kokoro."""
import json,sys,subprocess
from pathlib import Path
import numpy as np
import lameenc
import onnxruntime as ort
from kokoro_onnx import Kokoro

root=Path(__file__).resolve().parents[1]
folder=Path(sys.argv[1])
out=root/'assets'/'coach'
out.mkdir(exist_ok=True, parents=True)
options=ort.SessionOptions()
options.intra_op_num_threads=2
session=ort.InferenceSession(str(folder/'kokoro-v1.0.int8.onnx'), options, providers=['CPUExecutionProvider'])
voice=Kokoro.from_session(session,str(folder/'voices-v1.0.bin'))
book=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {coach} from './coach.js';console.log(JSON.stringify(coach))"],cwd=root))
for ch in sys.argv[2:] or book.keys():
    assert len(book[ch])>=10
    for n,phrase in enumerate(book[ch],1):
        file=out/f'{ch}-{n}.mp3'
        if file.exists():continue
        samples,rate=voice.create(phrase,voice='af_heart',speed=.94,lang='en-us')
        assert rate==24000 and np.isfinite(samples).all() and np.max(abs(samples))>.01
        samples=np.concatenate((samples,np.zeros(9600)))
        gain=min(.9/np.max(abs(samples)),.105/np.sqrt(np.mean(samples**2)))
        enc=lameenc.Encoder()
        enc.set_bit_rate(56)
        enc.set_in_sample_rate(rate)
        enc.set_channels(1)
        enc.set_quality(2)
        data=enc.encode((samples*gain*32767).astype('<i2').tobytes())+enc.flush()
        file.with_suffix('.part').write_bytes(data)
        file.with_suffix('.part').replace(file)
        print(file.name,round(len(samples)/rate,1),flush=True)
