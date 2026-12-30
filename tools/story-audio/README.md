# The narration of the "Our story" cartoon

Makes `public/audio/our-story.mp3` from the captions in `src/film/script.ts`. Not part of the website build. Run it again after changing a caption or a scene length.

1. In this folder: `pip install kokoro-onnx soundfile numpy scipy`, and download `kokoro-v1.0.onnx` and `voices-v1.0.bin` (Kokoro, Apache 2.0) from the releases of github.com/thewh1teagle/kokoro-onnx.
2. `python say.py af_heart .94` records each caption. Pronunciations of names are listed in `FIX`.
3. `python mix.py` adds the background sounds, all made in the script, and says if a line runs late.
4. `ffmpeg -i mix.wav -af "acompressor=threshold=-20dB:ratio=2:attack=8:release=160,loudnorm=I=-16:TP=-1.5:LRA=9" -ar 44100 -ac 1 -b:a 96k ../../public/audio/our-story.mp3`
