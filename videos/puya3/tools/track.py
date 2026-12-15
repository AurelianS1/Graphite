# per-frame face x in talk_h.mp4 (1920x1080, 30 fps) -> smoothed per segment -> json
import sys, json, subprocess, numpy as np, cv2
src, model, out = sys.argv[1], sys.argv[2], sys.argv[3]
cuts = [float(c) for c in sys.argv[4].split(',')]
W, H = 960, 540
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
det = cv2.FaceDetectorYN.create(model, '', (W, H), 0.6, 0.3, 50)
xs = []
while True:
    b = p.stdout.read(W * H * 3)
    if len(b) < W * H * 3: break
    f = np.frombuffer(b, np.uint8).reshape(H, W, 3)
    _, faces = det.detect(f)
    if faces is None or len(faces) == 0: xs.append(np.nan); continue
    fb = max(faces, key=lambda r: r[2] * r[3])
    xs.append((fb[0] + fb[2] / 2) / W)
xs = np.array(xs); n = len(xs); fps = 30
bounds = [0] + [round(c * fps) for c in cuts] + [n]
sm = np.zeros(n)
for a, b in zip(bounds[:-1], bounds[1:]):
    seg = xs[a:b].copy(); ok = ~np.isnan(seg)
    if ok.sum() == 0: seg[:] = 0.5
    else: seg = np.interp(np.arange(len(seg)), np.where(ok)[0], seg[ok])
    s = 0.35 * fps; k = np.arange(-int(3 * s), int(3 * s) + 1); g = np.exp(-k ** 2 / (2 * s * s)); g /= g.sum()
    pad = np.pad(seg, len(k) // 2, mode='edge'); sm[a:b] = np.convolve(pad, g, 'valid')
    print(f'seg {a/fps:6.2f}-{b/fps:6.2f}: detected {ok.mean()*100:3.0f}%  raw {np.nanmin(xs[a:b]) if ok.any() else 0:.2f}-{np.nanmax(xs[a:b]) if ok.any() else 0:.2f}  smooth {sm[a:b].min():.2f}-{sm[a:b].max():.2f}')
json.dump({'raw': [None if np.isnan(v) else round(float(v), 4) for v in xs], 'x': [round(float(v), 4) for v in sm]}, open(out, 'w'))
# keep the face inside the crop: never more than 0.07 of the width from the raw face centre
rawi = np.array([np.nan if v is None else v for v in xs])
for i in range(n):
    if not np.isnan(rawi[i]): sm[i] = min(max(sm[i], rawi[i] - 0.07), rawi[i] + 0.07)
json.dump({'raw': [None if np.isnan(v) else round(float(v), 4) for v in xs], 'x': [round(float(v), 4) for v in sm]}, open(out, 'w'))
