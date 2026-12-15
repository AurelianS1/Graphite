Face-following 9:16 crop for a take with several camera shots (graphite `prep` takes one --face-x).
1. `prep` as usual (it writes work/talk_h.mp4, the cut at 16:9).
2. `python -I track.py work/talk_h.mp4 yunet.onnx work/facex.json <cut times in s>`: face x per frame (OpenCV YuNet),
   smoothed inside each shot/jump cut. YuNet: opencv_zoo face_detection_yunet_2023mar.onnx. Needs opencv-python-headless.
3. `python -I crop.py work/talk_h.mp4 work/facex.json comp/assets/talk_v.mp4`.
Cuts used here: 1.7,4.3667,8.3667,10.8667,12.6667,15.9667,18.5
