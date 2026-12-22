# Film startowy

Potrzebne: `pip install bpy pybullet cairocffi opencv-python-headless numpy` i ffmpeg. W jednym folderze po kolei:

```
python3 tex.py
python3 sim2.py
python3 scene.py 720 1560 16 final 0-316-2
python3 snd.py
python3 post.py 720 1560 intro.mp4 24
```
