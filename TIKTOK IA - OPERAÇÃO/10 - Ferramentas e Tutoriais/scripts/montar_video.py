#!/usr/bin/env python3
"""Monta um vídeo vertical 9:16 a partir de um roteiro JSON (custo zero).

Uso:  python3 montar_video.py roteiro.json pasta_saida
Requisitos (todos gratuitos): ffmpeg, piper-tts + voz pt_BR (Hugging Face rhasspy/piper-voices).

Formato do roteiro:
{
  "titulo": "...", "voz": "/caminho/pt_BR-faber-medium.onnx", "velocidade": 0.9,
  "aviso_ia": "Personagem fictício criado com IA",
  "cenas": [ {"imagem": "a.png", "fala": "texto narrado", "movimento": "zoom_in|zoom_out|pan_up|pan_down", "titulo_tela": "opcional"} ]
}
"""
import json, os, subprocess, sys, wave, re

W, H, FPS = 1080, 1920, 30
FONTE = "DejaVu Sans"

def sh(cmd):
    subprocess.run(cmd, check=True)

def dur_wav(p):
    with wave.open(p) as w:
        return w.getnframes() / w.getframerate()

def tts(texto, voz, vel, saida):
    subprocess.run([sys.executable, "-m", "piper", "-m", voz, "--length-scale", str(vel), "-f", saida],
                   input=texto.encode(), check=True, capture_output=True)

CURTAS = {"o","a","os","as","de","da","do","das","dos","que","e","é","no","na","nos","nas","um","uma","pra","por","com","em","se","me","te","meu","minha"}

def blocos(texto, max_palavras=4):
    pal = texto.split()
    out, cur = [], []
    for i, p in enumerate(pal):
        cur.append(p)
        pontuacao = re.search(r"[.!?:,]$", p)
        fim_fraco = p.lower() in CURTAS and i + 1 < len(pal)
        if (len(cur) >= max_palavras and not fim_fraco) or (pontuacao and len(cur) >= 2) or len(cur) >= max_palavras + 2:
            out.append(" ".join(cur)); cur = []
    if cur: out.append(" ".join(cur))
    return out

def t_ass(s):
    h = int(s // 3600); m = int(s % 3600 // 60); sec = s % 60
    return f"{h}:{m:02d}:{sec:05.2f}"

def clipe(img, d, mov, saida):
    n = int(round(d * FPS)) + 1
    z = {"zoom_in": "min(1+0.0007*on,1.10)", "zoom_out": "max(1.10-0.0007*on,1)"}.get(mov, "1.08")
    if mov == "pan_up":
        x, y = "iw/2-(iw/zoom/2)", f"(ih-ih/zoom)*(1-on/{n})"
    elif mov == "pan_down":
        x, y = "iw/2-(iw/zoom/2)", f"(ih-ih/zoom)*on/{n}"
    else:
        x, y = "iw/2-(iw/zoom/2)", "ih/2-(ih/zoom/2)"
    vf = (f"scale={W*2}:{H*2}:force_original_aspect_ratio=increase:flags=lanczos,crop={W*2}:{H*2},"
          f"zoompan=z='{z}':x='{x}':y='{y}':d={n}:s={W}x{H}:fps={FPS},"
          f"eq=contrast=1.04:saturation=1.05,noise=alls=3:allf=t,format=yuv420p")
    sh(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", img, "-vf", vf, "-frames:v", str(n - 1),
        "-c:v", "libx264", "-preset", "medium", "-crf", "18", saida])

def main():
    rot_path, outdir = sys.argv[1], sys.argv[2]
    rot = json.load(open(rot_path))
    base = os.path.dirname(os.path.abspath(rot_path))
    os.makedirs(outdir, exist_ok=True)
    tmp = os.path.join(outdir, "_tmp"); os.makedirs(tmp, exist_ok=True)
    pausa = 0.25
    ev, t0, lista_v, lista_a = [], 0.0, [], []
    for i, c in enumerate(rot["cenas"]):
        a = os.path.join(tmp, f"a{i}.wav"); tts(c["fala"], rot["voz"], rot.get("velocidade", 1.0), a)
        da = dur_wav(a); d = da + pausa
        ap = os.path.join(tmp, f"ap{i}.wav")
        sh(["ffmpeg", "-v", "error", "-y", "-i", a, "-af", f"apad=pad_dur={pausa}", "-ar", "44100", "-ac", "2", ap])
        lista_a.append(ap)
        img = c["imagem"] if os.path.isabs(c["imagem"]) else os.path.join(base, c["imagem"])
        v = os.path.join(tmp, f"v{i}.mp4"); clipe(img, d, c.get("movimento", "zoom_in"), v); lista_v.append(v)
        bl = blocos(c["fala"]); tot = sum(len(b) for b in bl); t = t0
        for b in bl:
            db = da * len(b) / tot
            ev.append(("Fala", t, t + db, b)); t += db
        if c.get("titulo_tela"):
            ev.append(("Titulo", t0, t0 + d, c["titulo_tela"]))
        t0 += d
    total = t0
    if rot.get("aviso_ia"):
        ev.append(("Aviso", 0, total, rot["aviso_ia"]))
    ass = os.path.join(tmp, "legendas.ass")
    with open(ass, "w", encoding="utf-8") as f:
        f.write(f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Fala,{FONTE},74,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,6,2,2,80,80,620,1
Style: Titulo,{FONTE},84,&H0000E5FF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,7,2,8,70,70,260,1
Style: Aviso,{FONTE},34,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,0,0,0,0,100,100,0,0,3,2,0,8,40,40,120,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""")
        for st, a, b, txt in ev:
            txt = txt.upper() if st != "Aviso" else txt
            f.write(f"Dialogue: 0,{t_ass(a)},{t_ass(b)},{st},,0,0,0,,{txt}\n")
    with open(os.path.join(tmp, "v.txt"), "w") as f:
        f.writelines(f"file '{os.path.abspath(v)}'\n" for v in lista_v)
    with open(os.path.join(tmp, "a.txt"), "w") as f:
        f.writelines(f"file '{os.path.abspath(a)}'\n" for a in lista_a)
    sh(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(tmp, "v.txt"), "-c", "copy", os.path.join(tmp, "video.mp4")])
    sh(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(tmp, "a.txt"),
        "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "44100", os.path.join(tmp, "audio.wav")])
    final = os.path.join(outdir, rot.get("arquivo", "video_final.mp4"))
    sh(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(tmp, "video.mp4"), "-i", os.path.join(tmp, "audio.wav"),
        "-vf", f"ass={ass}", "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-profile:v", "high",
        "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final])
    capa = os.path.join(outdir, os.path.splitext(rot.get("arquivo", "video_final.mp4"))[0] + "_capa.jpg")
    sh(["ffmpeg", "-v", "error", "-y", "-ss", "1.0", "-i", final, "-frames:v", "1", "-q:v", "2", capa])
    print(f"OK {final} ({total:.1f}s)")

if __name__ == "__main__":
    main()
