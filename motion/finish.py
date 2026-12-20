"""Score, sound design and MP4 delivery. Run from the portfolio root after rendering."""
from pathlib import Path
import subprocess as sp
import sys
import numpy as np
from scipy import signal
from scipy.io.wavfile import write
import imageio_ffmpeg

OUT = Path('motion/.output')
FF = imageio_ffmpeg.get_ffmpeg_exe()
RATE = 48000
NAMES = ['pos-saas','access-ai','aura-ai']
TAU = 2*np.pi

def score(k):
    rng = np.random.default_rng(827+k)
    mix = np.zeros((18*RATE,2))
    def add(time, x, pan=0):
        start = round(RATE*time)
        n = min(len(x), len(mix)-start)
        if n>0:
            mix[start:start+n] += x[:n,None]*np.sqrt([1-pan,1+pan])
    def tone(start, note, dur, gain, pan=0, kind='pluck'):
        t = np.arange(round(dur*RATE))/RATE
        p = TAU*440*2**((note-69)/12)*t
        if kind=='keys':
            x = (np.sin(p)+.48*np.sin(1.003*p)+.21*np.sin(2*p))*(1-np.exp(-14*t))*np.exp(-1.25*t)
        elif kind=='bass':
            x = np.tanh(1.4*np.sin(p)+.3*np.sin(2*p))*np.exp(-3*t)
        else:
            x = (np.sin(p+.64*np.sin(p*2)*np.exp(-14*t))+.15*np.sin(3.003*p))*np.exp(-6*t)
        add(start, x*gain*np.minimum(1,500*t)*np.minimum(1,60*(dur-t)),pan)
    def noise(start, dur, lo, hi, vol, pan=0, sweep=False):
        t = np.arange(round(dur*RATE))/RATE
        x = signal.sosfilt(signal.butter(2,[lo,hi],fs=RATE,btype='bandpass',output='sos'),rng.standard_normal(len(t)))
        env = np.sin(np.pi*t/dur)**3 if sweep else np.exp(-8*t/dur)
        add(start,x*env*vol,pan)
    def kick(start, gain):
        t = np.arange(int(.34*RATE))/RATE
        add(start,gain*np.sin(TAU*(53*t+2.3*(1-np.exp(-44*t))))*np.exp(-15*t))
    # Eight harmonic changes, with a different voicing and groove per project.
    root = [38,41,36][k]
    chords = [[0,7,14,16],[5,12,16,21],[9,12,16,19],[7,14,17,21],[5,12,16,19],[9,16,19,24],[7,14,17,21],[0,7,14,16]]
    for j,chord in enumerate(chords):
        start = [0,2,3.5,5,8,10.4,12.8,15.8][j]
        for i,n in enumerate(chord):
            tone(start+.027*i,root+n+12,2.5,.064,(-1)**i*.4,'keys')
        tone(start,root+chord[0],1.5,.25,0,'bass')
        for idx,n in enumerate([[1,3,2],[3,2,1],[2,1,3]][k]):
            at = start+[0,.25,.75][idx]*(1 if k==0 else 1.22)
            tone(at,root+chord[n]+24,1.1,.116,(-1)**idx*.34)
            tone(at+.335,root+chord[n]+24,.8,.028,-(-1)**idx*.5)
    for at in [6.5,9.5,11.65,14.3]:
        tone(at,root+5,1.2,.17,0,'bass')
        for j,offset in enumerate([24,28,31]):
            tone(at+.14*j,root+offset,1.55,.06,(j-1)*.36,'keys')
    for i in range(32):
        start = .5*i
        if k==0 or i%2==0: kick(start,[.36,.14,.27][k])
        if i%2: noise(start,.145,1100,7800,[.116,.038,.078][k],.2)
        if k!=1:
            noise(start+.25,.105,6800,14000,.06,-.4)
            if i%4==3: tone(start+.25,root+7,.32,.16,0,'bass')
    for cut in [60,150,240,330,402,474] if k==1 else [60,150,240,312,384,474]:
        noise(cut/30-.25,.42,280,3200,.105,-.35,True)
        noise(cut/30-.14,.36,1500,8900,.047,.45,True)
        kick(cut/30,.23)
    for i,frame in enumerate([[73,159,188,268,295,323,397],[73,163,262,282,360,412],[130,163,246,252,258,351,397]][k]):
        noise(frame/30,.038,1400,6700,.31)
        tone(frame/30,root+43+(i%2)*5,.29,.095)
    if k==2:
        for j in range(28): noise(2.16+j*.063,.036,500,3200,.12,rng.uniform(-.45,.45))
    for j,n in enumerate([31,36,40]):
        tone([10.74,13.8,11.72][k]+.104*j,root+n,1.1,.138)
    mix *= np.minimum(1,np.arange(len(mix))[::-1]/(RATE*.55))[:,None]
    mix = np.tanh(mix*1.6)
    mix *= .66/np.max(abs(mix))
    write(OUT/(NAMES[k]+'.wav'),RATE,(32767*mix).astype(np.int16))

def encode(name):
    frames = sorted((OUT/name).glob('*.jpeg')) or sorted((OUT/name).glob('*.jpg'))
    assert len(frames)==540,(name,len(frames))
    def run(*args):
        sp.run([FF,'-hide_banner','-loglevel','error','-y',*args],check=True)
    files = sorted(frames,key=lambda p:int(p.stem.split('-')[-1]))
    target = Path('public/films')
    def picture(dest,params):
        p=sp.Popen([FF,'-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-',*params,'-pix_fmt','yuv420p','-movflags','+faststart',dest],stdin=sp.PIPE)
        for file in files: p.stdin.write(file.read_bytes())
        p.stdin.close()
        assert p.wait()==0
    picture(target/(name+'.mp4'),['-i',OUT/(name+'.wav'),'-c:a','aac','-b:a','192k','-c:v','libx264','-preset','fast','-crf','16'])
    picture(target/(name+'-preview.mp4'),['-vf','fps=24,scale=960:540:flags=lanczos','-an','-c:v','libx264','-preset','fast','-crf','22'])
    run('-i',files[510],'-frames:v','1','-q:v','2','public/images/'+name+'-film.jpg')

if __name__=='__main__':
    for name in sys.argv[1:] or NAMES:
        score(NAMES.index(name))
        if (OUT/name).exists(): encode(name)



