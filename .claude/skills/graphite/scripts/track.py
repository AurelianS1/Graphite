"""Face-following 9:16 crop: work/talk_h.mp4 (from prep) -> comp/assets/talk_v.mp4, for takes where the camera or the
speaker moves (multi-camera podcasts). Run it after prep, with the same --keep ranges:
  python -X utf8 -I track.py <video dir> '<ranges json>' '<camera cuts in the take, json>' '<prefer json>'
  ranges: [[a, b], ...] as given to prep --keep; camera cuts: take times where the shot changes (ffmpeg scene detect);
  prefer: [[voice_a, voice_b, "right"|"left"], ...] picks which face to follow in a two-shot.
Needs opencv-python-headless<4.13 in ~/.graphite/venv; fetches the res10 face detector (10 MB) into ~/.graphite/models once.
Smooths the face's x per shot (median + 0.45 s gaussian), so the crop glides and never jumps inside a shot."""
import sys, json, subprocess, numpy as np, cv2, os, urllib.request
MD = os.path.expanduser('~/.graphite/models'); os.makedirs(MD, exist_ok=True)
for n, u in (('deploy.prototxt', 'https://raw.githubusercontent.com/opencv/opencv/master/samples/dnn/face_detector/deploy.prototxt'),
             ('res10.caffemodel', 'https://raw.githubusercontent.com/opencv/opencv_3rdparty/dnn_samples_face_detector_20170830/res10_300x300_ssd_iter_140000.caffemodel')):
    if not os.path.exists(os.path.join(MD, n)): urllib.request.urlretrieve(u, os.path.join(MD, n))
D=sys.argv[1]; ranges=json.loads(sys.argv[2]); camcuts=json.loads(sys.argv[3]); prefer=json.loads(sys.argv[4])  # prefer: [[voice_a, voice_b, 'right'|'left'], ...]
src=os.path.join(D,'work','talk_h.mp4'); dst=os.path.join(D,'comp','assets','talk_v.mp4')
W,H,FPS=1920,1080,30
net=cv2.dnn.readNetFromCaffe(os.path.expanduser('~/.graphite/models/deploy.prototxt'),os.path.expanduser('~/.graphite/models/res10.caffemodel'))
# voice-time segment boundaries: range joins + camera cuts inside ranges
R=[(round(a*30)/30,round(b*30)/30) for a,b in ranges]
bounds=[0.0]; v=0.0
for a,b in R:
    for c in camcuts:
        if a<c<b: bounds.append(v+(c-a))
    v+=b-a; bounds.append(v)
bounds=sorted(set(round(x,4) for x in bounds))
def rd(p,w,h):
    return subprocess.Popen(['ffmpeg','-v','error','-i',p,'-vf',f'scale={w}:{h}','-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
pr=rd(src,640,360); xs=[]; i=0
while True:
    buf=pr.stdout.read(640*360*3)
    if len(buf)<640*360*3: break
    f=np.frombuffer(buf,np.uint8).reshape(360,640,3); t=i/FPS
    blob=cv2.dnn.blobFromImage(cv2.resize(f,(300,300)),1.0,(300,300),(104,177,123))
    net.setInput(blob); det=net.forward()[0,0]
    c=[(d[2],(d[3]+d[5])/2,(d[5]-d[3])) for d in det if d[2]>0.35]
    want=None
    for a,b,side in prefer:
        if a<=t<b: want=side
    if c:
        if want=='right': x=max(c,key=lambda z:z[1])[1]
        elif want=='left': x=min(c,key=lambda z:z[1])[1]
        else: x=max(c,key=lambda z:z[0]*z[2])[1]   # most confident x largest face
        xs.append(x)
    else: xs.append(np.nan)
    i+=1
xs=np.array(xs); n=len(xs); print('frames',n,'missing',int(np.isnan(xs).sum()))
out=np.zeros(n)
seg=[int(round(b*FPS)) for b in bounds]+[n]
seg=sorted(set(min(max(s,0),n) for s in seg))
for s,e in zip(seg[:-1],seg[1:]):
    if e<=s: continue
    y=xs[s:e].copy(); ok=~np.isnan(y)
    if ok.sum()==0: y[:]=0.5
    else: y=np.interp(np.arange(len(y)),np.where(ok)[0],y[ok])
    # robust: median filter then gaussian (sigma 0.45 s), edge-padded per shot
    k=7; yp=np.pad(y,k,mode='edge'); y=np.array([np.median(yp[j:j+2*k+1]) for j in range(len(y))])
    sg=0.45*FPS; r=int(3*sg); g=np.exp(-0.5*(np.arange(-r,r+1)/sg)**2); g/=g.sum()
    y=np.convolve(np.pad(y,r,mode='edge'),g,mode='valid')
    out[s:e]=y
CW=int(round(H*9/16/2)*2)  # 608
lefts=np.clip(out*W-CW/2,0,W-CW).astype(int)
json.dump({'bounds':bounds,'x':[round(float(v),3) for v in out]},open(os.path.join(D,'work','track.json'),'w'))
pr=rd(src,W,H)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{CW}x{H}','-r','30','-i','-','-vf','scale=1080:1920:flags=lanczos,setsar=1,format=yuv420p','-an','-c:v','libx264','-crf','14','-g','15','-r','30',dst],stdin=subprocess.PIPE)
for j in range(n):
    buf=pr.stdout.read(W*H*3)
    if len(buf)<W*H*3: break
    f=np.frombuffer(buf,np.uint8).reshape(H,W,3)
    enc.stdin.write(np.ascontiguousarray(f[:,lefts[j]:lefts[j]+CW]).tobytes())
enc.stdin.close(); enc.wait(); print('wrote',dst)
for b in bounds: 
    j=min(int(b*FPS),n-1); print(f'{b:6.2f} x={out[j]:.2f}')
