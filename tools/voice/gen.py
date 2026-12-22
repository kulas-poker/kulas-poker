# dealer's voice: natural neural Polish voice (Piper "gosia", CC0), warmed up and softened; clips are packed into mp3 files + a map
import glob,json,os,subprocess,numpy as np,re,sys
from piper_tts import PiperVoice,SynthesisConfig
from scipy.signal import butter,sosfilt,resample_poly
V=PiperVoice.load('/tmp/tts/vits-piper-pl_PL-gosia-medium/pl_PL-gosia-medium.onnx'); SR=V.config.sample_rate
def tts(text,ls=1.10):
    x=np.concatenate([c.audio_float_array for c in V.synthesize(text,SynthesisConfig(length_scale=ls,noise_scale=.4,noise_w_scale=.6))]).astype(np.float64)
    e=np.convolve(np.abs(x),np.ones(120)/120,'same'); on=np.where(e>.0035)[0]
    if len(on): x=x[max(0,on[0]-700):min(len(x),on[-1]+1500)]
    k=min(len(x),120); x[:k]*=np.linspace(0,1,k); k=min(len(x),900); x[-k:]*=np.linspace(1,0,k)
    return x
lo=butter(2,75,'hp',fs=SR,output='sos'); warm=butter(1,260,'lp',fs=SR,output='sos'); air=butter(2,6500,'lp',fs=SR,output='sos')
ir=np.random.default_rng(1).normal(size=int(.16*SR))*np.exp(-np.arange(int(.16*SR))/SR/.035); ir/=np.sqrt((ir**2).sum())
def soft(x):   # close-microphone warmth: a little more low end, tamed highs, gentle level, a breath of room
    y=sosfilt(lo,x); y=.35*sosfilt(air,y)+.65*y+.30*sosfilt(warm,y)
    env=np.sqrt(np.convolve(y*y,np.ones(700)/700,'same')+1e-6); y=y/(env**.30); y=y/np.abs(y).max()
    y=np.concatenate([y,np.zeros(len(ir)//2)]); y=y+.03*np.convolve(y,ir)[:len(y)]
    r=np.sqrt((y[np.abs(y)>.03]**2).mean()); y=y*(.17/r); return np.tanh(y*1.1)/1.1
NAMES='''Paweł Kuba Jakub Marta Tomek Tomasz Ania Anna Adam Basia Czarek Dorota Edek Fela Gienek Hela Igor Kasia Katarzyna Asia Joanna Gosia Małgorzata Magda Magdalena Ola Aleksandra Olek Aleksander Aleks Alek Piotr Piotrek Krzysztof Krzysiek Krzyś Michał Marcin Marek Mariusz Mateusz Maciej Maciek Łukasz Rafał Robert Grzegorz Grzesiek Dariusz Darek Artur Andrzej Bartek Bartosz Bartłomiej Dawid Damian Daniel Dominik Dominika Emil Emilia Eryk Ewa Ewelina Filip Franek Franciszek Gabriel Gabriela Gabrysia Halina Hanna Hania Henryk Hubert Irek Ireneusz Irena Iwona Iza Izabela Jacek Jan Janek Janusz Jarek Jarosław Jerzy Jurek Józef Józek Julia Julka Justyna Kacper Kamil Kamila Karol Karolina Kinga Klaudia Konrad Krystian Krystyna Leszek Lena Leon Lidia Maja Maria Marysia Marian Mariola Marlena Martyna Marzena Mikołaj Milena Mirek Mirosław Monika Natalia Natalka Nikola Norbert Oliwia Oskar Patryk Patrycja Paulina Przemek Przemysław Radek Radosław Remek Renata Roman Ryszard Rysiek Sandra Sebastian Seba Sławek Sławomir Stanisław Staszek Stefan Sylwia Szymon Tadeusz Tadek Teresa Tymon Tymek Urszula Ula Waldek Waldemar Weronika Wiesław Wiesiek Wiktor Wiktoria Witek Witold Władek Wojciech Wojtek Zbigniew Zbyszek Zenek Zofia Zosia Zuzanna Zuza Żaneta Agnieszka Aga Alicja Ala Beata Bogdan Bożena Czesław Danuta Danka Daria Elżbieta Ela Grażyna Jola Jolanta Kornelia Krzychu Kulas Lech Lucjan Ludwik Łucja Max Maks Maksymilian Nina Olga Olaf Pola Rafi Ksawery Antoni Antek Ignacy Alan Aneta Angelika Arek Arkadiusz Błażej Borys Celina Cezary Denis Diana Edward Edyta Eliza Ernest Eugeniusz Feliks Gracjan Gustaw Jagoda Jeremi Jędrzej Kazimierz Kazik Kajetan Kuba Laura Liliana Mieszko Nadia Nikodem Robson Roksana Seweryn Tobiasz Tola Wanda Zdzisław Zdzisiek Gracz'''.split()
NAMES=list(dict.fromkeys(NAMES))
CASE={'Ty':'Ty'}
ONE={'dwójka':2,'trójka':3,'czwórka':4,'piątka':5,'szóstka':6,'siódemka':7,'ósemka':8,'dziewiątka':9,'dziesiątka':10,'walet':11,'dama':12,'król':13,'as':14}
GEN='dwójek trójek czwórek piątek szóstek siódemek ósemek dziewiątek dziesiątek waletów dam króli asów'.split()
NOM='dwójki trójki czwórki piątki szóstki siódemki ósemki dziewiątki dziesiątki walety damy króle asy'.split()
LOC='dwójkach trójkach czwórkach piątkach szóstkach siódemkach ósemkach dziewiątkach dziesiątkach waletach damach królach asach'.split()
TO='piątki szóstki siódemki ósemki dziewiątki dziesiątki waleta damy króla asa'.split()
# key (what the app writes) -> what is spoken
P={}
for k,s in {'Czek':'Czekasz.','Pas':'Pasujesz.','Sprawdzasz':'Sprawdzasz','Stawiasz':'Stawiasz','Podbijasz do':'Podbijasz do','Ol-in!':'Ol in!','Twój czas minął':'Twój czas minął.','Zgarniasz pulę':'Zgarniasz pulę!','Wygrywasz':'Wygrywasz!','Flop':'Trzy karty na stół.','Tern':'Czwarta karta.','Riwer':'Ostatnia karta.','Remis! Podział puli.':'Mamy remis. Podział puli.','po':'po','żetonów':'żetonów.','i':'i','Ty':'Ty','Twoja kolej':'Teraz twój ruch.','Nowe rozdanie':'Nowe rozdanie.','Dzień dobry, zaczynamy grę.':'Dzień dobry! Zaczynamy grę.','Dziękuję za grę':'Dziękuję za grę. Do zobaczenia!','Proszę obstawiać':'Proszę obstawiać.'}.items(): P[k]=s
for k,v in ONE.items(): P['Wysoka karta, '+k]=f'Wysoka karta: {k}.'
for g in GEN: P['Para '+g]=f'Para {g}.'; P['Kareta '+g]=f'Kareta {g}!'
for a in NOM: P['Trójka, '+a]=f'Trójka: {a}.'; P['Dwie pary, '+a]=f'Dwie pary: {a}'; P['i '+a]=f'i {a}.'; P['Full, '+a]=f'Full: {a}'
for l in LOC: P['na '+l]=f'na {l}.'
for t in TO: P['Strit do '+t]=f'Strit do {t}.'; P['Kolor do '+t]=f'Kolor do {t}.'; P['Poker do '+t]=f'Poker do {t}!'
P['Poker królewski']='Poker królewski!'
def num(n):
    U=' jeden dwa trzy cztery pięć sześć siedem osiem dziewięć'.split(' '); T='dziesięć jedenaście dwanaście trzynaście czternaście piętnaście szesnaście siedemnaście osiemnaście dziewiętnaście'.split(); D='  dwadzieścia trzydzieści czterdzieści pięćdziesiąt sześćdziesiąt siedemdziesiąt osiemdziesiąt dziewięćdziesiąt'.split(' '); H=' sto dwieście trzysta czterysta pięćset sześćset siedemset osiemset dziewięćset'.split(' ')
    w=[]; h,r=divmod(n,100); 
    if h: w.append(H[h])
    if 10<=r<20: w.append(T[r-10])
    else:
        if r//10: w.append(D[r//10])
        if r%10: w.append(U[r%10])
    return ' '.join(w)
NUM={str(n):num(n) for n in range(5,1000,5)}
TH={'1000':'tysiąc','2000':'dwa tysiące','3000':'trzy tysiące','4000':'cztery tysiące'}; TH.update({f'{n}000':f'{w} tysięcy' for n,w in zip(range(5,10),'pięć sześć siedem osiem dziewięć'.split())})
NUM.update(TH)
def pack(name,items):
    buf=[np.zeros(int(.1*SR))]; pos=.1; m={}
    for k,s in items:
        y=soft(tts(s)); m[k]=[round(pos,3),round(len(y)/SR,3)]; buf+= [y,np.zeros(int(.12*SR))]; pos+=len(y)/SR+.12
    x=(np.concatenate(buf)*32767).clip(-32767,32767).astype('<i2'); os.makedirs('out',exist_ok=True)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','48k',f'out/{name}.mp3'],input=x.tobytes(),check=True); return m
def slug(n): return n.lower().translate(str.maketrans('ąćęłńóśźż','acelnoszz'))
MAP={'base':pack('base',list(P.items())),'num':pack('num',list(NUM.items())),'names':{}}
print('base ok',flush=True)
for n in NAMES:
    MAP['names'][slug(n)]=pack('n-'+slug(n),[(k,s.format(n)) for k,s in (('',"{}"),(', czek','{}, czek.'),(' pasuje','{} pasuje.'),(' sprawdza','{} sprawdza'),(' stawia','{} stawia'),(' podbija do','{} podbija do'),(', ol-in!','{}, ol in!'),(', czas minął','{}, czas minął.'),(' zgarnia pulę','{} zgarnia pulę.'),(' wygrywa','{} wygrywa!'),(', twój ruch','{}, twój ruch.'))])
json.dump(MAP,open('out/map.json','w'),ensure_ascii=False,separators=(',',':')); print('done',len(NAMES))
