// Skyarium's sounds on the browser's audio thread. The planes are jets (owner, 2026-12-11; src/sound.ts says what
// each voice is): a roar of noise through the air's low-pass (bright close, dull far), a low rumble loudest behind the
// engines, the fan's whine (two tones and a band of noise round them) that climbs with the spool and sits forward,
// a crackle behind a plane on its takeoff run, the ground's echo and each ear's lag. Voice 0 the picked plane, 1–4
// the loudest round about. Under it all the calm breeze (the app's OutdoorSound: a gust target every 8–16 s, eased
// over 5 s). Generated live: nothing to download, never loops.
const VOICES = 8, PARAMS = 9, RING = 4096;   // gain, cutoff, pan, pitch, comb, spool, aft, whine, roll

class SkyariumSound extends AudioWorkletProcessor {
  constructor(options) {
    super();
    this.target = new Float32Array(VOICES * PARAMS); this.now = new Float32Array(VOICES * PARAMS);
    for (let v = 0; v < VOICES; v++) { const k = v * PARAMS; this.target[k + 1] = this.now[k + 1] = 300; this.target[k + 3] = this.now[k + 3] = 1; this.target[k + 4] = this.now[k + 4] = 0.001; }
    // Per voice: the roar's filter, the rumble's, the whine's phases and its noise band, the crackle, the level's drift.
    this.lp1 = new Float32Array(VOICES); this.lp2 = new Float32Array(VOICES); this.rum = new Float32Array(VOICES); this.rum2 = new Float32Array(VOICES);
    this.ph1 = new Float32Array(VOICES); this.ph2 = new Float32Array(VOICES); this.ph3 = new Float32Array(VOICES); this.wb1 = new Float32Array(VOICES); this.wb2 = new Float32Array(VOICES); this.wob = new Float32Array(VOICES);
    this.crack = new Float32Array(VOICES); this.bd1 = new Float32Array(VOICES); this.bd2 = new Float32Array(VOICES); this.rl1 = new Float32Array(VOICES); this.rl2 = new Float32Array(VOICES); this.seam = new Float32Array(VOICES);
    this.drift = new Float32Array(VOICES).fill(1); this.driftTarget = new Float32Array(VOICES).fill(1); this.toDrift = new Int32Array(VOICES);
    this.ring = new Float32Array(VOICES * RING); this.write = 0;
    // The breeze (OutdoorSound).
    this.breeze = 0; this.brown = [0, 0]; this.wLow = [0, 0]; this.wBand = [0, 0]; this.rHigh = [0, 0]; this.rLow = [0, 0];
    this.gust = 0.2; this.gustTarget = 0.3; this.toGust = 0;
    this.s = 0x9e3779b9 >>> 0;
    // The field's hum: every running engine beyond the voices, as one soft wash (src/sound.ts update).
    this.fieldTarget = { level: 0, spool: 0 }; this.fieldNow = 0; this.fieldSpool = 0; this.fl1 = 0; this.fl2 = 0; this.fph = [0, 0, 0];
    // The mix's dials (the sound lab sends { tune }; the page keeps these).
    this.tune = { master: 0.95, roar: 0.7, body: 1.2, rumble: 10, roll: 1, idleWhine: 0.5, idleHz: 4300, field: 1, whine: 0.35, whineLo: 700, whineHi: 3400, crackle: 1 };
    this.port.onmessage = (e) => {
      const { voices, breeze, tune, field } = e.data;
      if (field) this.fieldTarget = field;
      if (tune) Object.assign(this.tune, tune);
      if (breeze != null) this.breeze = breeze;
      if (voices) for (let v = 0; v < VOICES; v++) {
        const k = v * PARAMS, x = voices[v];
        // A voice that's gone fades out where it was rather than jumping.
        if (x) { this.target[k] = x.gain; this.target[k + 1] = x.cutoffHz; this.target[k + 2] = x.pan; this.target[k + 3] = x.pitch; this.target[k + 4] = x.combSec; this.target[k + 5] = x.spool; this.target[k + 6] = x.aft; this.target[k + 7] = x.whine; this.target[k + 8] = x.roll ?? 0; }
        else this.target[k] = 0;
      }
    };
    // Starting settings, as a message would give them (offline renders run before any message arrives).
    if (options?.processorOptions) this.port.onmessage({ data: options.processorOptions });
  }
  // xorshift32 white noise, −1…1 (the app's is 64-bit; the sound is the same).
  white() { let x = this.s; x ^= x << 13; x ^= x >>> 17; x ^= x << 5; this.s = x >>> 0; return (this.s / 4294967296) * 2 - 1; }
  tap(v, delay) {
    const back = Math.min(Math.max(delay * sampleRate, 0), RING - 2), i = back | 0, f = back - i;
    const a = this.ring[v * RING + (this.write - i + RING) % RING], b = this.ring[v * RING + (this.write - i - 1 + RING) % RING];
    return a + (b - a) * f;
  }
  process(_in, outputs) {
    const out = outputs[0], L = out[0], R = out[1] ?? out[0], n = L.length, rate = sampleRate, TAU = 2 * Math.PI;
    L.fill(0); if (R !== L) R.fill(0);
    const ease = 1 / (0.35 * rate);
    const fc = new Float32Array(VOICES), fr = 1 - Math.exp(-TAU * 70 / rate), fr2 = 1 - Math.exp(-TAU * 160 / rate), fb = 2 * Math.sin(Math.PI * 170 / rate), frl = 1 - Math.exp(-TAU * 55 / rate), frl2 = 1 - Math.exp(-TAU * 110 / rate);
    const w1 = new Float32Array(VOICES), w2 = new Float32Array(VOICES), w3 = new Float32Array(VOICES), fwb = new Float32Array(VOICES), lv = [], late = [], live = [];
    const slow = () => {
      for (let v = 0; v < VOICES; v++) {
        const k = v * PARAMS;
        live[v] = this.now[k] > 0.001 || this.target[k] > 0.001;
        fc[v] = 2 * Math.sin(Math.PI * Math.min(this.now[k + 1], rate / 6) / rate);
        // The whine: the fan's tone climbing with the spool (≈ 700 Hz at idle to 3.4 kHz at full), a second a fifth up,
        // and the Doppler on both.
        const sp = this.now[k + 5], pitch = this.now[k + 3], f = (this.tune.whineLo + (this.tune.whineHi - this.tune.whineLo) * Math.pow(sp, 0.8)) * pitch;
        w1[v] = TAU * f / rate; w2[v] = TAU * f * 1.5 / rate;
        // The idle whine: the turbine's high note, there at idle and taxi, buried as it spools up.
        w3[v] = TAU * this.tune.idleHz * (1 + 0.15 * sp) * pitch / rate;
        fwb[v] = 2 * Math.sin(Math.PI * Math.min(f * 1.02, rate / 6) / rate);
        const pan = this.now[k + 2] * 0.9;
        lv[v] = [Math.cos((pan + 1) * Math.PI / 4), Math.sin((pan + 1) * Math.PI / 4)];
        late[v] = [Math.max(pan, 0) * 0.0006, Math.max(-pan, 0) * 0.0006];   // the far ear up to 0.6 ms late
      }
    };
    // Breeze filters.
    const gustEase = 1 / (5 * rate), aHigh = 1 - Math.exp(-TAU * 3500 / rate), aLow = 1 - Math.exp(-TAU * 1200 / rate);
    for (let i = 0; i < n; i++) {
      if (i % 128 === 0) slow();
      this.write = (this.write + 1) % RING;
      for (let v = 0; v < VOICES; v++) {
        if (!live[v]) continue;
        const k = v * PARAMS;
        for (let p = 0; p < PARAMS; p++) this.now[k + p] += (this.target[k + p] - this.now[k + p]) * ease;
        const gain = this.now[k], spool = this.now[k + 5], aft = this.now[k + 6], whine = this.now[k + 7], w = this.white();
        // The roar: noise through a two-pole low-pass (the air's), a little resonant.
        this.lp1[v] += fc[v] * this.lp2[v]; this.lp2[v] += fc[v] * (w - this.lp1[v] - 1.1 * this.lp2[v]);
        const roar = this.lp1[v];
        // The body: a broad band round 170 Hz, the engine's chest under the roar, with thrust.
        this.bd1[v] += fb * this.bd2[v]; this.bd2[v] += fb * (w - this.bd1[v] - 1.4 * this.bd2[v]);
        const body = this.bd2[v] * 2.2 * (0.3 + 0.7 * spool);
        // The rumble: the lowest part, behind the engines and with thrust.
        this.rum[v] += (w - this.rum[v]) * fr; this.rum2[v] += (this.rum[v] - this.rum2[v]) * fr2;
        // Low sound spreads round a jet more evenly than its roar (owner: the rumble belongs to the run down the runway too).
        const rumble = this.rum2[v] * this.tune.rumble * (0.25 + 0.75 * spool) * (0.85 + 0.25 * aft);
        // The runway under its wheels: a deep rumble with speed, thumping a little as it crosses the joints (about every
        // 5 m: ~16 a second at takeoff speed).
        const roll = this.now[k + 8];
        let rolling = 0;
        if (roll > 0.005) {
          this.rl1[v] += (w - this.rl1[v]) * frl; this.rl2[v] += (this.rl1[v] - this.rl2[v]) * frl2;
          this.seam[v] = (this.seam[v] + TAU * (2 + 14 * roll) / rate) % TAU;
          rolling = this.rl2[v] * 14 * roll * (0.75 + 0.25 * Math.sin(this.seam[v])) * this.tune.roll;
        }
        // The whine: two tones, wobbling a little, and a narrow band of noise round the first (a fan, not a sine).
        this.wob[v] += (w * 0.5 - this.wob[v]) * 0.0004;
        this.ph1[v] = (this.ph1[v] + w1[v] * (1 + this.wob[v] * 0.01)) % TAU; this.ph2[v] = (this.ph2[v] + w2[v]) % TAU;
        this.wb1[v] += fwb[v] * this.wb2[v]; this.wb2[v] += fwb[v] * (w - this.wb1[v] - this.wb2[v] / 18);
        this.ph3[v] = (this.ph3[v] + w3[v] * (1 + this.wob[v] * 0.006)) % TAU;
        const idleTone = Math.sin(this.ph3[v]) * this.tune.idleWhine * Math.max(1 - 1.3 * spool, 0) * (1 + this.wob[v] * 3);
        const tone = ((Math.sin(this.ph1[v]) * 0.55 + Math.sin(this.ph2[v]) * 0.2 + this.wb2[v] * 0.6) * (1 + this.wob[v] * 2) + idleTone) * whine;
        // The crackle behind a plane on its takeoff run: sparse pops, close in.
        if (spool > 0.8 && aft > 0.4 && gain > 0.25 && this.white() > 1 - 0.0012 * aft) this.crack[v] = this.white() * 1.4;
        this.crack[v] *= 0.985;
        const T = this.tune, mixed = roar * T.roar + body * T.body + rumble + rolling + tone * T.whine + this.crack[v] * aft * T.crackle;
        this.ring[v * RING + this.write] = gain > 0.001 ? mixed : 0;
        if (gain <= 0.001) continue;
        if (this.toDrift[v] <= 0) { this.driftTarget[v] = 0.85 + 0.15 * Math.abs(this.white()); this.toDrift[v] = ((1.5 + 2 * Math.abs(this.white())) * rate) | 0; }
        this.toDrift[v]--; this.drift[v] += (this.driftTarget[v] - this.drift[v]) / (1.0 * rate);
        const comb = this.now[k + 4];
        for (let ch = 0; ch < 2; ch++) {
          const s = this.tap(v, late[v][ch]) + 0.45 * this.tap(v, late[v][ch] + comb);
          (ch ? R : L)[i] += s * this.tune.master * gain * lv[v][ch] * this.drift[v];
        }
      }
      // The field's hum: a low wash of far engines and, as far off as they are, a faint cluster of their whines.
      if (i % 128 === 0) { this.fieldNow += (this.fieldTarget.level - this.fieldNow) * 0.02; this.fieldSpool += (this.fieldTarget.spool - this.fieldSpool) * 0.02; }
      if (this.fieldNow > 0.0005) {
        const w = this.white(), ff = 1 - Math.exp(-TAU * 380 / rate);
        this.fl1 += (w - this.fl1) * ff; this.fl2 += (this.fl1 - this.fl2) * ff;
        let tones = 0;
        for (let j = 0; j < 3; j++) { this.fph[j] = (this.fph[j] + TAU * (this.tune.idleHz * [0.93, 1, 1.07][j] * (1 + 0.15 * this.fieldSpool)) / rate) % TAU; tones += Math.sin(this.fph[j]); }
        const s = (this.fl2 * 2.4 + tones * 0.012 * Math.max(1 - this.fieldSpool, 0.2)) * this.fieldNow * this.tune.field * this.tune.master;
        L[i] += s; if (R !== L) R[i] += s;
      }
      if (this.breeze > 0) {
        if (this.toGust <= 0) { const u = Math.abs(this.white()); this.gustTarget = 0.1 + 0.75 * u * u; this.toGust = ((8 + 8 * Math.abs(this.white())) * rate) | 0; }
        this.toGust--; this.gust += (this.gustTarget - this.gust) * gustEase;
        const f = 2 * Math.sin(Math.PI * (220 + 380 * this.gust) / rate), damping = 1 / 0.9, g = this.gust;
        for (let ch = 0; ch < 2; ch++) {
          const w = this.white();
          this.wLow[ch] += f * this.wBand[ch]; this.wBand[ch] += f * (w - this.wLow[ch] - damping * this.wBand[ch]);
          this.brown[ch] = (this.brown[ch] + w * 0.02) * 0.997;
          this.rHigh[ch] += (w - this.rHigh[ch]) * aHigh; this.rLow[ch] += (w - this.rLow[ch]) * aLow;
          const s = this.wBand[ch] * 0.7 * (0.15 + 0.85 * g) + (this.rHigh[ch] - this.rLow[ch]) * 0.085 * g * g * g + this.brown[ch] * 0.17 * (0.4 + 0.6 * g);
          (ch ? R : L)[i] += s * this.breeze;
        }
      }
    }
    return true;
  }
}
registerProcessor('skyarium-sound', SkyariumSound);
