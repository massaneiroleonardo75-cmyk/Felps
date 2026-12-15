// node render.js [id-filter] [--preview]
// Renders every video in videos.js to ../videos/<id>.mp4 + ../capas/<id>.jpg
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const videos = require(process.env.VIDEOS ? path.resolve(process.env.VIDEOS) : './videos.js');
// Narração (ElevenLabs): cada [pause] do roteiro marca a troca de cena.
// As cenas passam a durar exatamente o trecho falado; a última segura 1,8 s após a fala (mín. 31 s no total).
const NARR = path.resolve(__dirname, '..', 'narracao');
videos.forEach(v => {
  const jf = path.join(NARR, v.id + '.json');
  if (!fs.existsSync(jf) || !fs.existsSync(path.join(NARR, v.id + '.mp3'))) return;
  const { cuts, end } = JSON.parse(fs.readFileSync(jf, 'utf8'));
  if (cuts.length + 1 !== v.scenes.length) { console.warn('narração não alinha com cenas:', v.id); return; }
  const marks = [0, ...cuts.map(c => c - 0.12)];
  const mp3 = path.join(NARR, v.id + '.mp3');
  if (!v.minDur) { // semana 1: cena = trecho falado
    v.scenes.forEach((sc, i) => { sc.dur = +((i < cuts.length ? marks[i + 1] : end + 1.8) - marks[i]).toFixed(3); });
    const T = v.scenes.reduce((a, s) => a + s.dur, 0);
    if (T < 31) v.scenes[v.scenes.length - 1].dur += 31 - T;
    v.narration = mp3; return;
  }
  // narração enxuta: cada cena dura max(fala, tempo mínimo de leitura); a fala de cada cena é reposicionada no início dela
  let S = 0; const parts = [];
  v.scenes.forEach((sc, i) => {
    const a = marks[i], b = i < cuts.length ? marks[i + 1] : end + 0.3;
    const d = Math.max(b - a + (i < cuts.length ? 0.2 : 1.8), sc.dur);
    parts.push(`[0:a]atrim=${a.toFixed(3)}:${b.toFixed(3)},asetpts=PTS-STARTPTS,adelay=${Math.round(S * 1000)}|${Math.round(S * 1000)}[s${i}]`);
    sc.dur = +d.toFixed(3); S += d;
  });
  if (S < 31) v.scenes[v.scenes.length - 1].dur += 31 - S;
  const padded = `/tmp/claude-0/s/324027444663/scratchpad/audio/${v.id}-voz.wav`;
  fs.mkdirSync(path.dirname(padded), { recursive: true });
  require('child_process').execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp3, '-filter_complex',
    parts.join(';') + ';' + v.scenes.map((_, i) => `[s${i}]`).join('') + `amix=inputs=${v.scenes.length}:normalize=0[o]`, '-map', '[o]', '-ac', '1', '-ar', '44100', padded]);
  v.narration = padded;
});

const FPS = 30;
const OUT = path.resolve(__dirname, '..');
const filter = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : null;
const preview = process.argv.includes('--preview');

// ---------- soundtrack (synthesised, royalty-free) ----------
function soundtrack(video, T) {
  const SR = 44100, N = Math.ceil(T * SR), L = new Float32Array(N), R = new Float32Array(N);
  const bpm = 104, beat = 60 / bpm;
  const prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]; // Am F C G
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  for (let i = 0; i < N; i++) {
    const t = i / SR, b = t / beat, bar = Math.floor(b / 4) % 4, bp = b % 1;
    let s = 0;
    // pad
    for (const m of prog[bar]) { const f = hz(m); s += 0.045 * (Math.sin(2 * Math.PI * f * t) + 0.35 * Math.sin(2 * Math.PI * f * 2.003 * t) + 0.15 * Math.sin(2 * Math.PI * f * 3.01 * t)); }
    // bass (root, 8ths)
    const root = hz(prog[bar][0] - 24); const e8 = (b * 2) % 1;
    s += 0.16 * Math.sin(2 * Math.PI * root * t) * Math.exp(-e8 * 3);
    // kick on every beat
    const kt = bp * beat; s += 0.42 * Math.sin(2 * Math.PI * (48 + 90 * Math.exp(-kt * 30)) * kt) * Math.exp(-kt * 9);
    // clap on 2 & 4
    const bb = b % 2; if (bb >= 1) { const ct = (bb - 1) * beat; s += 0.10 * rnd() * Math.exp(-ct * 22); }
    // hats on offbeats
    const ht = ((b + .5) % 1) * beat; s += 0.035 * rnd() * Math.exp(-ht * 60);
    // pluck arpeggio (16ths) for energy
    const e16 = Math.floor(b * 4), p16 = (b * 4) % 1; const note = prog[bar][e16 % 3] + 12;
    s += 0.05 * Math.sin(2 * Math.PI * hz(note) * t) * Math.exp(-p16 * 6);
    const fade = Math.min(1, t / 0.05, (T - t) / 1.2);
    L[i] = R[i] = s * Math.max(0, fade);
  }
  // whoosh at scene changes
  let acc = 0;
  video.scenes.forEach((sc, k) => {
    acc += sc.dur; if (k === video.scenes.length - 1) return;
    const st = Math.floor((acc - 0.3) * SR), len = Math.floor(0.55 * SR);
    let lp = 0;
    for (let j = 0; j < len && st + j < N; j++) {
      const x = j / len, env = Math.sin(Math.PI * x) ** 2; const a = 0.02 + 0.25 * x; lp += a * (rnd() - lp);
      L[st + j] += 0.22 * lp * env; R[st + j] += 0.22 * lp * env * 0.9;
    }
  });
  let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const buf = Buffer.alloc(44 + N * 4); const gain = 0.7 / peak;
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(L[i] * gain * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(R[i] * gain * 32767), 46 + i * 4); }
  return buf;
}

(async () => {
  fs.mkdirSync(path.join(OUT, 'videos'), { recursive: true });
  fs.mkdirSync(path.join(OUT, 'capas'), { recursive: true });
  fs.mkdirSync('/tmp/claude-0/s/324027444663/scratchpad/audio', { recursive: true });
  const browser = await chromium.launch();
  const todo = videos.filter(v => !filter || v.id.includes(filter));
  await Promise.all(todo.map(async (v) => {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    await page.goto('file://' + path.join(__dirname, 'render.html'));
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => Promise.all(['900 40px Inter', '800 40px Inter', '700 40px Inter', '600 40px Inter', '500 40px Inter'].map(f => document.fonts.load(f))));
    const T = await page.evaluate(vv => window.setVideo(vv), v);
    // cover
    const cov = await page.evaluate(vv => window.cover(vv), v);
    fs.writeFileSync(path.join(OUT, 'capas', v.id + '.jpg'), Buffer.from(cov.split(',')[1], 'base64'));
    await page.evaluate(vv => window.setVideo(vv), v);
    if (preview) {
      let acc = 0; const dir = '/tmp/claude-0/s/324027444663/scratchpad/preview'; fs.mkdirSync(dir, { recursive: true });
      for (let k = 0; k < v.scenes.length; k++) {
        const t = acc + v.scenes[k].dur * .85; acc += v.scenes[k].dur;
        const d = await page.evaluate(tt => window.frame(tt, .8), t);
        fs.writeFileSync(`${dir}/${v.id}-${k}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
      }
      const d0 = await page.evaluate(() => window.frame(0, .8));
      fs.writeFileSync(`${dir}/${v.id}-f0.jpg`, Buffer.from(d0.split(',')[1], 'base64'));
      await page.close(); return;
    }
    const wav = `/tmp/claude-0/s/324027444663/scratchpad/audio/${v.id}.wav`;
    fs.writeFileSync(wav, soundtrack(v, T));
    const outFile = path.join(OUT, 'videos', v.id + '.mp4');
    // mix: trilha abaixada (ducking) sob a voz + voz normalizada
    const audioArgs = v.narration
      ? ['-i', wav, '-i', v.narration, '-filter_complex',
         '[2:a]aresample=44100,highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6,apad,asplit=2[vo][sc];' +
         '[1:a]volume=0.55[mu];[mu][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=350[duck];' +
         '[duck][vo]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[a]', '-map', '0:v', '-map', '[a]']
      : ['-i', wav];
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      ...audioArgs, '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', String(FPS),
      '-c:a', 'aac', '-b:a', '160k', '-ar', '44100', '-shortest', '-movflags', '+faststart', outFile], { stdio: ['pipe', 'inherit', 'inherit'] });
    const frames = Math.round(T * FPS);
    for (let f = 0; f < frames; f++) {
      const d = await page.evaluate(tt => window.frame(tt, .93), f / FPS);
      const ok = ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'));
      if (!ok) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    await new Promise(r => ff.on('close', r));
    console.log('ok', v.id, T.toFixed(1) + 's', frames, 'frames');
    await page.close();
  }));
  await browser.close();
})();
