import re,json,sys,os,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
import onnxruntime as ort
from kokoro_onnx import Kokoro
voice=sys.argv[1];speed=float(sys.argv[2]);only=sys.argv[3:] 
src=open('../../src/film/script.ts').read()
scenes=[]
for m in re.finditer(r"\{ d: ([\d.]+), m: [\d.]+, year: '([^']*)', say: \[(.*)\] \},",src):
    scenes.append((float(m[1]),[(float(a),b or c) for a,b,c in re.findall(r"\[([\d.]+), (?:'([^']*)'|\"([^\"]*)\")\]",m[3])]))
assert len(scenes)==14
FIX=[("Qur'an","kʊɹˈɑːn"),("Jumuah","dʒˈʊmuːˌɑː"),("Taaleem","tɑːlˈiːm"),("Masjid","mˈʌsdʒɪd"),("masjid","mˈʌsdʒɪd"),("Ameen","ɑːmˈiːn"),("Zakariah","zˌækəɹˈiːjə"),("Al-Islam","ˌæl ɪslˈɑːm"),("Muslims","mˈʊslɪmz"),("Muslim","mˈʊslɪm"),("janazah","dʒənˈɑːzə"),("Imam","ɪmˈɑːm"),("Mohammed","mʊhˈɑːməd"),("Muhammad","mʊhˈɑːməd"),("Faruq","fəɹˈuːk"),("Bilal","bɪlˈɑːl"),("Rasheed","ɹəʃˈiːd")]
NUM=[("1960s","nineteen sixties"),("1975","nineteen seventy five"),("1979","nineteen seventy nine"),("1717","seventeen seventeen"),("40th","fortieth"),("“",""),("”","")]
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
def ph(t):
    for a,b in NUM: t=t.replace(a,b)
    out=''
    # phonemize between the names, then put the names in by hand
    pat='('+'|'.join(re.escape(a) for a,_ in FIX)+')'
    d=dict(FIX)
    for part in re.split(pat,t):
        if part in d: out+=d[part]
        elif part.strip():
            L=' ' if part[0]==' ' else '';R=' ' if part[-1]==' ' else ''
            p=k.tokenizer.phonemize(part.strip(),'en-us').strip(); 
            out+=L+p+(R)
    return re.sub(r' ([,.;:])',r'\1',out)
os.makedirs(voice,exist_ok=True);rows=[]
for i,(d,say) in enumerate(scenes):
    for j,(at,t) in enumerate(say):
        if only and f'{i}_{j}' not in only: continue
        p=ph(t);a,sr=k.create(p,voice=voice,speed=speed,is_phonemes=True)
        nz=np.where(np.abs(a)>.015)[0];a=a[max(0,nz[0]-600):nz[-1]+1500].copy();a[-1400:]*=np.linspace(1,0,1400)**2;a[:300]*=np.linspace(0,1,300)
        sf.write(f'{voice}/{i}_{j}.wav',a,sr);room=(say[j+1][0] if j+1<len(say) else d)-at
        rows.append([i,j,at,round(len(a)/sr,2),room,t,p])
if not only: json.dump([[d,[[a,t] for a,t in s]] for d,s in scenes],open('scenes.json','w'))
json.dump(rows,open(voice+'/rows.json','w'))
for r in rows: print(r[0],r[1],'len',r[3],'room',r[4],'OVER' if r[3]>r[4]-.9 else '')
