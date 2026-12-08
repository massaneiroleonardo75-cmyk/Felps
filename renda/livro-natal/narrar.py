"""Narra o roteiro do livro em MP3, de graça, com o modelo aberto Kokoro (licença Apache 2.0, uso comercial permitido).

Uso:
  python narrar.py roteiro-audio.txt saida.mp3 [voz] [velocidade]

Vozes em português do Brasil: pf_dora (mulher), pm_alex (homem), pm_santa (voz grave, "Papai Noel").
Precisa dos arquivos kokoro-v1.0.onnx e voices-v1.0.bin (veja COMO-VENDER.md) na pasta indicada
pela variável KOKORO_DIR (padrão: ./modelo).
"""
import os
import subprocess
import sys
import tempfile

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

PAUSA_PARAGRAFO = 0.9  # segundos de silêncio entre parágrafos


def narrar(texto: str, saida: str, voz: str = "pf_dora", velocidade: float = 0.92) -> None:
    pasta = os.environ.get("KOKORO_DIR", "modelo")
    kokoro = Kokoro(os.path.join(pasta, "kokoro-v1.0.onnx"), os.path.join(pasta, "voices-v1.0.bin"))
    pedacos, taxa = [], 24000
    for paragrafo in [p.strip() for p in texto.split("\n\n") if p.strip()]:
        audio, taxa = kokoro.create(paragrafo, voice=voz, speed=velocidade, lang="pt-br")
        pedacos += [audio, np.zeros(int(taxa * PAUSA_PARAGRAFO), dtype=audio.dtype)]
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        sf.write(tmp.name, np.concatenate(pedacos), taxa)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp.name, "-b:a", "128k", saida], check=True)
    os.unlink(tmp.name)


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    voz = sys.argv[3] if len(sys.argv) > 3 else "pf_dora"
    vel = float(sys.argv[4]) if len(sys.argv) > 4 else 0.92
    with open(sys.argv[1], encoding="utf-8") as f:
        narrar(f.read(), sys.argv[2], voz, vel)
    print(f"Áudio pronto: {sys.argv[2]}")
