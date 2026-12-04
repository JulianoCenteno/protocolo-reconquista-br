import json,re,subprocess,os,sys
PY=os.path.expandvars(r"%LOCALAPPDATA%\forja-video-venv\Scripts\python.exe"); M=r"C:\Users\Windows\.claude\skills\criativos-video\scripts\montar.py"
ILU='../ilustrado/'; R='../../vsl/v2/flow/'; V1='../../vsl/'
mus={"suspense":{"arquivo":"../../vsl/musicas/piano_thoughtful_ivan_luzan.mp3","virada":0,"vol":0.15},"vitoria":{"arquivo":"../../vsl/musicas/esperanca_uplifting_glow_loop.mp3","golpe":0,"vol":0.13}}
E=lambda t,c="0xFF3B3B",ct="0xFFB3B3":{"preset":"etiqueta","texto":t,"cor":c,"cor_texto":ct,"y":150}
J=lambda tit,l,c="0xFF3B3B",pisca=False:{"preset":"janela","titulo":tit,"cor":c,"linhas":l,"y":180,"t0":0.0,"pisca":pisca}
cta=lambda sub:{"preset":"cta","botao":"TOQUE EM SAIBA MAIS","sub":sub,"y":1540}
vid=lambda s,ov,frac=None:{**{"img":s,"modo":"video","inicio":0,"overlays":ov},**({"frac":frac} if frac else {})}
img=lambda s,modo,ov,frac=None:{**{"img":s,"modo":modo,"overlays":ov},**({"frac":frac} if frac else {})}
G="0x4DFF8A";GT="0xB8FFD0";Y="0xFFC93C";YT="0xFFE29A";quiz=ILU+'imagens/c1_07_quiz.png'
def base(n,voz,vit,ov,cenas): return n,{"voz":voz,"roteiro":f"{n.split('_')[0].replace('criativo','c')}_roteiro.txt","saida":n+".mp4","segurar_fim":1.3,"musicas":mus,"frase_virada":"","frase_vitoria":vit,"particulas":False,"overlays":ov,"cenas":cenas}
C=[base("criativo8_2h_da_manha","voz/c8c_v1.mp3","Faz o diagnóstico",
  {"g":J("POV",[["2H DA MANHÃ",100],["abriu a conversa dela de novo",44]],"0xFF3B3B",True),"d":E("DIGITOU. APAGOU. DIGITOU."),"p":J("PARA.",[["vai te aproximar",56],["ou te afastar?",70,"0xFF3B3B"]]),"cta":cta("Diagnóstico grátis · 1 minuto")},
  [[vid(R+'r_prq_02.mp4',["g"])],[vid(R+'r_prq_08.mp4',["d"])],[vid(R+'r_prq_05.mp4',["p"])],[img(quiz,"in",["cta"])]]),
 base("criativo9_nao_manda","voz/c9_v1.mp3","Existe um jeito",
  {"g":J("NÃO MANDE ISSO",[["“oi, sumida”",100,"0xFF3B3B"]],"0xFF3B3B",True),"f":E("A QUE MAIS FAZ ELA SE FECHAR"),"j":E("DEPENDE DA FASE DELA",Y,YT),"cta":cta("Descubra a fase dela · 1 minuto")},
  [[vid(ILU+'flow/flow_c1_02.mp4',["g"])],[img(ILU+'imagens/c1_06b.png',"soco",["f"])],[vid(ILU+'flow/flow_c4_04.mp4',["j"])],[img(quiz,"in",["cta"])]]),
 base("criativo10_qual_seu_caso","voz/c10_v1.mp3","Responde seis",
  {"g":J("QUAL É O SEU CASO?",[["visualiza e não responde",52],["demora horas",52],["responde seco",52]],Y),"f":E("CADA FASE, UM PASSO DIFERENTE",Y,YT),"e":E("CERTO NA FASE ERRADA = AFASTA"),"cta":cta("Grátis · 6 perguntas")},
  [[img(ILU+'imagens/c1_05.png',"in",["g"])],[img(ILU+'imagens/c1_06a.png',"in",["f"],0.34),img(ILU+'imagens/c1_06b.png',"in",["f"],0.33),img(ILU+'imagens/c1_06c.png',"in",["f"],0.33)],[vid(ILU+'flow/flow_c1_04.mp4',["e"])],[img(quiz,"in",["cta"])]]),
 base("criativo11_pare_de_rolar","voz/c11_v1.mp3","Antes de dar",
  {"g":J("PARE DE ROLAR",[["terminaram faz pouco tempo?",52]],"0xFF3B3B",True),"r":E("TENTAR RESOLVER TUDO DE UMA VEZ"),"c":E("SÓ CONFIRMA QUE TERMINAR FOI CERTO"),"cta":cta("Diagnóstico grátis · 1 minuto")},
  [[img(ILU+'imagens/c1_01.png',"in_flash",["g"])],[vid(ILU+'flow/flow_c1_03.mp4',["r"])],[vid(ILU+'flow/flow_c1_04.mp4',["c"])],[img(quiz,"in",["cta"])]])]
def render(n): subprocess.run([PY,'-I',M,'cfg_'+n+'.json'],check=True,capture_output=True)
for n,c in C:
    json.dump(c,open('cfg_'+n+'.json','w',encoding='utf-8'),ensure_ascii=False,indent=1); render(n)
    # a montagem grava as palavras em <saida>.json, que sobrescreve a config: reescrevo a config depois
    P=json.load(open(n+'.json',encoding='utf-8')); L=[l for l in open(c['roteiro'],encoding='utf-8').read().splitlines() if l.strip()]
    i=0;st=[]
    for l in L: st.append(P[i]['start']);i+=len(re.findall(r'[\wÀ-ÿ]+',l))
    st[0]=0;st.append(P[-1]['end']+1.3);d=[st[k+1]-st[k] for k in range(len(L))]
    for k,cena in enumerate(c['cenas']):
        for s in cena:
            if s['modo']!='video': continue
            src=s['img'];D=d[k]*s.get('frac',1)+0.3;usa=3.8 if 'flow_c1_03' in src else 5.0;sp=min(1.5,max(1.0,D/usa))
            out=f"clips/{n}_{k+1}.mp4"
            fc=f"[0:v]trim=0:{usa},setpts=PTS-STARTPTS,setpts={sp:.3f}*PTS,fps=30,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0,trim=0:{D:.2f},setpts=PTS-STARTPTS[o]"
            subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-filter_complex',fc,'-map','[o]','-an','-c:v','libx264','-crf','17',out],check=True); s['img']=out
    json.dump(c,open('cfg_'+n+'.json','w',encoding='utf-8'),ensure_ascii=False,indent=1); render(n)
    print(n,[round(x,1) for x in d])
