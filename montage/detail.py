import sys, numpy as np
SR=11025
x=np.fromfile(sys.argv[1],dtype=np.int16).astype(np.float32)/32768
hop=128;n=1024;w=np.hanning(n)
fr=np.lib.stride_tricks.sliding_window_view(x,n)[::hop]*w
S=np.abs(np.fft.rfft(fr,axis=1)); f=np.fft.rfftfreq(n,1/SR)
L=np.log1p(10*S); o=np.maximum(0,np.diff(L,axis=0)).sum(1); dt=hop/SR
low=S[:,f<150].sum(1)
# refine BPM 95-110 & 140-160 by comb over whole
best=None
for bpm in np.arange(95,165,0.05):
    T=60/bpm
    for ph in np.arange(0,T,0.01):
        idx=((np.arange(ph,len(o)*dt,T))/dt).astype(int); idx=idx[idx<len(o)]
        s=o[idx].mean()
        if best is None or s>best[0]: best=(s,bpm,ph)
print("best bpm %.2f phase %.3f"%(best[1],best[2]))
T=60/best[1];ph=best[2]
# per-beat: onset at beat, low energy
for k in range(int((len(o)*dt-ph)/T)):
    t=ph+k*T; i=int(t/dt)
    if i+3>=len(o): break
    lo=low[i:i+int(T/dt)].mean(); rm=np.sqrt(np.mean(x[int(t*SR):int((t+T)*SR)]**2))
    print(f"{k:3d} {t:6.2f}s on{o[max(0,i-2):i+3].max():6.1f} low{lo:7.1f} rms{20*np.log10(rm+1e-6):6.1f}")
