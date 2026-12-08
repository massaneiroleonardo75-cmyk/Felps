"""Narra o roteiro do livro em MP3, com cara de narração de desenho: voz tratada, música de fundo e efeitos.

Tudo é gratuito e pode ser vendido:
- Voz: modelo aberto Kokoro (licença Apache 2.0, uso comercial permitido).
- Música: "Noite Feliz" (Franz Gruber, 1818, domínio público) tocada por uma caixinha de música sintetizada aqui.
- Efeitos (sinos, batidas, brilho, vento, passos na neve): sintetizados aqui, do zero.

Uso:
  python narrar.py roteiro-audio.txt saida.mp3 [voz] [velocidade] [--sem-trilha]

Vozes em português do Brasil: pm_santa (grave, "Papai Noel", padrão), pf_dora (mulher), pm_alex (homem).
Precisa dos arquivos kokoro-v1.0.onnx e voices-v1.0.bin na pasta indicada por KOKORO_DIR (padrão: ./modelo),
e do ffmpeg instalado.
"""
import os
import subprocess
import sys
import tempfile

import numpy as np
import soundfile as sf

TAXA = 24000
PAUSA = 0.7  # silêncio entre parágrafos (s)
rng = np.random.default_rng(7)


def t(seg):
    return np.arange(int(TAXA * seg)) / TAXA


def nota(n):
    """Frequência de uma nota MIDI."""
    return 440.0 * 2 ** ((n - 69) / 12)


def sino(freq, dur=1.6, vol=0.5):
    """Timbre de caixinha de música / sino: parciais com decaimento rápido."""
    x = t(dur)
    som = sum(a * np.sin(2 * np.pi * freq * r * x) * np.exp(-x * d)
              for r, a, d in [(1, 1.0, 3.0), (2.0, 0.35, 5.0), (3.01, 0.18, 8.0), (4.2, 0.08, 12.0)])
    ataque = np.minimum(1, x / 0.004)
    return vol * som * ataque


def ruido(dur):
    return rng.standard_normal(int(TAXA * dur))


def passa_baixa(x, alfa):
    """Filtro passa-baixa de 1 polo; alfa pode variar no tempo (array) para varreduras."""
    alfa = np.broadcast_to(alfa, x.shape)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc += alfa[i] * (x[i] - acc)
        y[i] = acc
    return y


def misturar(base, som, inicio):
    i = int(inicio * TAXA)
    fim = i + len(som)
    if fim > len(base):
        base = np.concatenate([base, np.zeros(fim - len(base))])
    base[i:fim] += som
    return base


# ---------------- efeitos ----------------
def sinos_treno(dur=2.4, vol=0.22):
    out = np.zeros(int(TAXA * (dur + 0.6)))
    for k in range(int(dur * 9)):
        ini = k / 9 + rng.uniform(0, 0.02)
        x = t(0.25)
        guizo = sum(np.sin(2 * np.pi * f * x) for f in rng.uniform(2800, 7200, 5)) * np.exp(-x * 28)
        env = np.sin(np.pi * min(1, ini / dur)) ** 0.6
        out = misturar(out, vol * env * guizo / 5 * (0.7 + 0.6 * (k % 2)), ini)
    return out


def batidas(n=3, vol=0.7):
    out = np.zeros(int(TAXA * (n * 0.32 + 0.3)))
    for k in range(n):
        x = t(0.18)
        tum = np.sin(2 * np.pi * (180 - 400 * x) * x) * np.exp(-x * 30)
        estalo = passa_baixa(ruido(0.18), 0.25) * np.exp(-x * 90) * 0.6
        out = misturar(out, vol * (tum + estalo), k * 0.32)
    return out


def brilho(vol=0.15):
    out = np.zeros(int(TAXA * 2.2))
    for k, n in enumerate([84, 88, 91, 96, 100, 103]):
        out = misturar(out, sino(nota(n), 1.2, vol * (0.6 + 0.08 * k)), k * 0.07)
    x = t(1.4)
    cintila = sum(np.sin(2 * np.pi * f * x) for f in rng.uniform(5000, 9000, 6)) * np.exp(-x * 3) * 0.02
    return misturar(out, cintila * (rng.random(len(x)) > 0.7), 0.3)


def vento(dur=1.4, vol=0.35):
    x = t(dur)
    alfa = 0.02 + 0.25 * np.sin(np.pi * x / dur) ** 2
    return vol * passa_baixa(ruido(dur), alfa) * np.sin(np.pi * x / dur) ** 2 * 2.5


def passos_neve(n=4, vol=0.35):
    out = np.zeros(int(TAXA * (n * 0.42 + 0.3)))
    for k in range(n):
        x = t(0.16)
        crec = passa_baixa(ruido(0.16) * (rng.random(len(x)) > 0.55), 0.35) * np.exp(-x * 18)
        out = misturar(out, vol * crec * 2, k * 0.42)
    return out


def acorde_manha(vol=0.18):
    out = np.zeros(int(TAXA * 3))
    for k, n in enumerate([72, 76, 79, 84]):
        out = misturar(out, sino(nota(n), 2.6, vol), k * 0.12)
    return out


# Efeito tocado ANTES de cada parágrafo do roteiro (ordem do livro de Natal):
# 0 título, 1 janela, 2 elfo, 3 oficina, 4 renas, 5 trenó, 6 telhado, 7 manhã.
EFEITOS = {
    0: [sinos_treno],
    1: [brilho],
    2: [batidas],
    3: [vento, brilho],
    4: [passos_neve],
    5: [sinos_treno, vento],
    6: [brilho],
    7: [acorde_manha],
}


# ---------------- música ----------------
# "Noite Feliz" (domínio público): (nota MIDI, tempos). Compasso 3/4.
G, A, E, D2, B, C2, F2, E2, C, F, D = 67, 69, 64, 74, 71, 72, 77, 76, 60, 65, 62
MELODIA = [(G, 1.5), (A, .5), (G, 1), (E, 3), (G, 1.5), (A, .5), (G, 1), (E, 3),
           (D2, 2), (D2, 1), (B, 3), (C2, 2), (C2, 1), (G, 3),
           (A, 2), (A, 1), (C2, 1.5), (B, .5), (A, 1), (G, 1.5), (A, .5), (G, 1), (E, 3),
           (A, 2), (A, 1), (C2, 1.5), (B, .5), (A, 1), (G, 1.5), (A, .5), (G, 1), (E, 3),
           (D2, 2), (D2, 1), (F2, 1.5), (D2, .5), (B, 1), (C2, 3), (E2, 3),
           (C2, 1), (G, 1), (E, 1), (G, 1.5), (F, .5), (D, 1), (C + 12, 6)]
ACORDES = ['C', 'C', 'C', 'C', 'G', 'G', 'C', 'C', 'F', 'F', 'C', 'C', 'F', 'F', 'C', 'C',
           'G', 'G', 'C', 'C', 'C', 'G', 'C', 'C']
RAIZ = {'C': 48, 'F': 53, 'G': 55}
TEMPO = 0.5  # segundos por tempo (bem calmo, de ninar)


def musica(duracao):
    """Caixinha de música + base suave, repetida até cobrir a duração."""
    volta = np.zeros(int(TAXA * (sum(d for _, d in MELODIA) * TEMPO + 3)))
    pos = 0.0
    for n, d in MELODIA:
        volta = misturar(volta, sino(nota(n + 12), 1.8, 0.16), pos * TEMPO)
        pos += d
    for i, ac in enumerate(ACORDES):
        x = t(3 * TEMPO + 0.4)
        env = np.minimum(1, x / 0.3) * np.minimum(1, (x[-1] - x) / 0.4 + 0.001)
        r = nota(RAIZ[ac])
        pad = (np.sin(2 * np.pi * r * x) + 0.5 * np.sin(2 * np.pi * r * 1.5 * x) + 0.35 * np.sin(2 * np.pi * r * 2.52 * x))
        volta = misturar(volta, 0.05 * pad * env, i * 3 * TEMPO)
    passo = int(sum(d for _, d in MELODIA) * TEMPO * TAXA)
    out = np.zeros(int(TAXA * duracao) + len(volta))
    for ini in range(0, int(TAXA * duracao), passo):
        out[ini:ini + len(volta)] += volta
    return out[:int(TAXA * duracao)]


# ---------------- montagem ----------------
def narrar(texto, saida, voz="pm_santa", velocidade=0.9, trilha=True):
    from kokoro_onnx import Kokoro  # importado aqui para o resto do arquivo funcionar sem o modelo

    pasta = os.environ.get("KOKORO_DIR", "modelo")
    kokoro = Kokoro(os.path.join(pasta, "kokoro-v1.0.onnx"), os.path.join(pasta, "voices-v1.0.bin"))
    voz_trilha, fx_trilha = np.zeros(int(TAXA * 1.0)), np.zeros(0)
    cursor = 1.0 if trilha else 0.2  # deixa a música "abrir" antes da primeira fala
    for i, paragrafo in enumerate(p.strip() for p in texto.split("\n\n") if p.strip()):
        if trilha:
            espera = 0.0
            for k, efeito in enumerate(EFEITOS.get(i, [])):
                som = efeito()
                fx_trilha = misturar(fx_trilha, som, cursor + k * 0.35)
                espera = max(espera, k * 0.35 + len(som) / TAXA)
            if espera:
                # a fala entra quando o efeito já está acabando (entre 1,1 s e 2,4 s depois)
                cursor += min(max(espera - 0.8, 1.1), 2.4)
        audio, taxa = kokoro.create(paragrafo, voice=voz, speed=velocidade, lang="pt-br")
        assert taxa == TAXA
        voz_trilha = misturar(voz_trilha, audio.astype(np.float64), cursor)
        cursor += len(audio) / TAXA + PAUSA

    total = cursor + 3.0
    if trilha:
        fx_trilha = misturar(fx_trilha, sinos_treno(3.0, 0.16), cursor - 0.2)
    with tempfile.TemporaryDirectory() as tmp:
        caminhos = {}
        for nome, trilho in [("voz", voz_trilha), ("fx", fx_trilha), ("musica", musica(total) if trilha else np.zeros(1))]:
            trilho = np.concatenate([trilho, np.zeros(max(0, int(TAXA * total) - len(trilho)))])[:int(TAXA * total)]
            caminhos[nome] = os.path.join(tmp, f"{nome}.wav")
            sf.write(caminhos[nome], np.clip(trilho, -1, 1).astype(np.float32), TAXA)

        # Voz de desenho: mais encorpada, comprimida e com um leve eco de sala.
        cadeia_voz = ("highpass=f=70,equalizer=f=160:t=q:w=1:g=3,equalizer=f=3200:t=q:w=1.5:g=2,"
                      "acompressor=threshold=-20dB:ratio=3:attack=8:release=180,"
                      "aecho=0.85:0.6:40|75:0.18|0.10")
        if trilha:
            grafo = (f"[0:a]{cadeia_voz},asplit=3[v][sc][sc2];"
                     "[2:a]volume=0.55,afade=t=in:d=1.5,afade=t=out:st=" + f"{total - 2.5:.2f}" + ":d=2.5[m];"
                     "[m][sc]sidechaincompress=threshold=0.02:ratio=6:attack=30:release=600[md];"
                     "[1:a]volume=0.8[f];"
                     "[f][sc2]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=300[fd];"
                     "[v][md][fd]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,alimiter=limit=0.89[out]")
        else:
            grafo = f"[0:a]{cadeia_voz},loudnorm=I=-14:TP=-1.5:LRA=9,alimiter=limit=0.89[out]"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", caminhos["voz"], "-i", caminhos["fx"],
                        "-i", caminhos["musica"], "-filter_complex", grafo, "-map", "[out]",
                        "-ar", "44100", "-b:a", "160k", saida], check=True)


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) < 2:
        sys.exit(__doc__)
    with open(args[0], encoding="utf-8") as f:
        narrar(f.read(), args[1],
               voz=args[2] if len(args) > 2 else "pm_santa",
               velocidade=float(args[3]) if len(args) > 3 else 0.9,
               trilha="--sem-trilha" not in sys.argv)
    print(f"Áudio pronto: {args[1]}")
