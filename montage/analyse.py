import sys, numpy as np
SR=11025
def load(p): return np.fromfile(p,dtype=np.int16).astype(np.float32)/32768
def onset(x,hop=256,n=1024):
    w=np.hanning(n); fr=np.lib.stride_tricks.sliding_window_view(x,n)[::hop]*w
    S=np.abs(np.fft.rfft(fr,axis=1)); S=np.log1p(10*S)
    o=np.maximum(0,np.diff(S,axis=0)).sum(1); return o, hop/SR
def bpm(o,dt):
    o=o-o.mean(); ac=np.correlate(o,o,'full')[len(o)-1:]
    lags=np.arange(len(ac))*dt; m=(lags>60/180)&(lags<60/80)
    best=lags[m][np.argmax(ac[m])]; return 60/best
for p in sys.argv[1:]:
    x=load(p); dur=len(x)/SR
    rms=[20*np.log10(np.sqrt(np.mean(x[int(i*SR):int((i+1)*SR)]**2))+1e-6) for i in range(int(dur))]
    o,dt=onset(x); b=bpm(o,dt)
    prof=''.join(' .:-=+*#%@'[min(9,max(0,int((r+40)/3.5)))] for r in rms)
    j=np.diff(rms); top=np.argsort(j)[-3:][::-1]
    print(f"{p.split('/')[-1][:-4]:9s} {dur:5.0f}s {b:5.1f}bpm peak{max(rms):5.1f}dB drops@{[int(t)+1 for t in top]}\n  {prof}")
