# talk_h.mp4 + facex.json -> 9:16 talk_v.mp4 (full-height crop that follows the face)
import sys, json, subprocess, numpy as np
src, fj, out = sys.argv[1:4]
X = json.load(open(fj))['x']; W, H = 1920, 1080; cw = 608
dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{cw}x{H}', '-r', '30', '-i', '-',
    '-vf', 'scale=1080:1920:flags=lanczos,setsar=1,format=yuv420p', '-an', '-c:v', 'libx264', '-crf', '14', '-g', '15', '-r', '30', out], stdin=subprocess.PIPE)
i = 0
while True:
    b = dec.stdout.read(W * H * 3)
    if len(b) < W * H * 3: break
    f = np.frombuffer(b, np.uint8).reshape(H, W, 3)
    x0 = int(round(min(max(X[min(i, len(X) - 1)] * W - cw / 2, 0), W - cw)))
    enc.stdin.write(np.ascontiguousarray(f[:, x0:x0 + cw]).tobytes()); i += 1
enc.stdin.close(); enc.wait(); print('frames', i)
