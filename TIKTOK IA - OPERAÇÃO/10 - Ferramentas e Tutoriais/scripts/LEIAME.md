# Scripts da operação (custo zero)

## Instalação (servidor Linux / nuvem)
```bash
pip install piper-tts faster-whisper diffusers transformers accelerate torch
mkdir -p VOZES && cd VOZES
curl -LO https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/faber/medium/pt_BR-faber-medium.onnx
curl -LO https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/faber/medium/pt_BR-faber-medium.onnx.json
```
Não recomendado no notebook de 8 GB sem placa de vídeo (gerar imagens consome ~5 GB de RAM).

## 1. Gerar imagens — `gerar_imagens.py`
Recebe um JSON com uma lista de pedidos `{"p": prompt, "s": semente, "o": arquivo_saida}`:
```bash
python3 gerar_imagens.py pedidos.json
```
SDXL-Turbo, 4 passos, 512×896 (9:16), ~15 s por imagem em CPU. Mesma semente + mesmo prompt = mesma imagem.

## 2. Montar vídeo — `montar_video.py`
```bash
cd "07 - Legendas e Roteiros/V001"
python3 "../../10 - Ferramentas e Tutoriais/scripts/montar_video.py" roteiro_V001.json "../../05 - Vídeos em Produção/V001"
```
O campo `voz` do roteiro aponta para o arquivo .onnx baixado acima. Gera: narração, legendas sincronizadas, títulos, aviso "criado com IA", zoom/pan suave, áudio normalizado (-14 LUFS), MP4 1080×1920 e capa.
