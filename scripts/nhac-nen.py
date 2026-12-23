# Chạy: python scripts/nhac-nen.py <thư mục ra> (cần numpy, soundfile, ffmpeg)
# Nhạc nền Góc thiền: tổng hợp hoàn toàn bằng máy từ các âm hình sin, không dùng mẫu thu hay giai điệu của ai.
# Vòng lặp 96 giây; tệp dài 100 giây vì 4 giây cuối lặp lại 4 giây đầu để trang nối vòng êm.
import numpy as np,soundfile as sf,subprocess,sys
SR=44100;T=96;N=SR*T;t=np.arange(N)/SR;out=sys.argv[1]
def add(buf,start,sig):
    i=(int(start*SR)+np.arange(len(sig)))%N;np.add.at(buf,i,sig)
hz=lambda m:440*2**((m-69)/12)
rng=np.random.default_rng(7)
def pad(notes,start,dur,g):
    n=int(dur*SR);x=np.arange(n)/SR;u=np.clip(np.minimum(x,dur-x)/12,0,1);env=np.sin(np.pi/2*u)
    L=np.zeros(n);R=np.zeros(n)
    for m in notes:
        for det,pan in((-1.6,.2),(0,.5),(1.7,.8)):
            f=hz(m)*2**(det/1200);v=0
            for h,a in((1,1),(2,.28),(3,.09),(4,.03)):
                v=v+a*np.sin(2*np.pi*f*h*x+rng.uniform(0,6.28))*(1+.12*np.sin(2*np.pi*rng.uniform(.05,.13)*x+rng.uniform(0,6)))
            v*=env*g*(.75 if m<48 else 1 if m<60 else .7);L+=v*np.cos(pan*np.pi/2);R+=v*np.sin(pan*np.pi/2)
    return L,R
def tone(m,g,dur=9):
    n=int(dur*SR);x=np.arange(n)/SR;f=hz(m);a=1-np.exp(-x/.045)
    return g*a*(np.sin(2*np.pi*f*x)*np.exp(-x/2.4)+.22*np.sin(2*np.pi*2.0*f*x)*np.exp(-x/1.3)+.05*np.sin(2*np.pi*3.01*f*x)*np.exp(-x/.6))
def render(name,tones):
    L=np.zeros(N);R=np.zeros(N)
    # bốn hợp âm mở, mỗi hợp âm 24 giây, chồng nhau để chuyển rất chậm (thang ngũ cung Rê)
    for i,ch in enumerate(((38,45,50,57,62),(43,50,55,59,62),(40,47,52,57,64),(45,52,57,61,64))):
        a,b=pad(ch,i*24-6,36,.05);add(L,i*24-6,a);add(R,i*24-6,b)
    if tones:
        seq=[(3,74),(10.5,69),(19,66),(28,71),(37,67),(45,74),(52,76),(61,71),(69,64),(77,69),(85,73),(91.5,69)]
        for s,m in seq:
            x=tone(m,.05);p=rng.uniform(.3,.7);add(L,s,x*np.cos(p*np.pi/2));add(R,s,x*np.sin(p*np.pi/2))
            for k,d in enumerate((.41,.83,1.29)): add(R if k%2 else L,s+d,x*(.22*.55**k))
    y=np.stack([L,R],1);F=np.fft.rfft(y,axis=0);f=np.fft.rfftfreq(N,1/SR);F*=(1/np.sqrt(1+(f/1900)**4)*(f/np.sqrt(f**2+45**2)))[:,None];y=np.fft.irfft(F,N,axis=0)
    y=np.concatenate([y,y[:4*SR]]);y*=10**(-24/20)/np.sqrt((y**2).mean());sf.write(f'{out}/{name}.wav',y,SR)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{out}/{name}.wav','-b:a','64k',f'{out}/{name}.mp3'],check=True)
render('nen-em',False);render('nen-chuong',True)
