/**
 * DESPACHA, BRASÍLIA! - Sistema de Áudio Procedural + Trilha Sonora Dinâmica (Web Audio API)
 * Inclui BGM estilo Bossa/Cozy Overcooked (que acelera na reta final!), carimbo, vozes e turbo.
 */

class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicEnabled = true;
    this.musicPlaying = false;
    this.musicFast = false;
    this.musicStep = 0;
    this.musicTimer = null;
    this.lastStepTime = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopMusicLoop();
    } else if (this.musicPlaying) {
      this.scheduleNextMusicBeat();
    }
    return this.muted;
  }

  startMusic() {
    this.init();
    this.musicPlaying = true;
    this.musicFast = false;
    if (!this.muted && !this.musicTimer) {
      this.scheduleNextMusicBeat();
    }
  }

  stopMusic() {
    this.musicPlaying = false;
    this.stopMusicLoop();
  }

  stopMusicLoop() {
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  setMusicFastMode(isFast) {
    this.musicFast = isFast;
  }

  scheduleNextMusicBeat() {
    this.stopMusicLoop();
    if (!this.musicPlaying || this.muted || !this.musicEnabled) return;

    this.playMusicBeat(this.musicStep);
    this.musicStep = (this.musicStep + 1) % 16;

    const intervalMs = this.musicFast ? 145 : 210;
    this.musicTimer = setTimeout(() => this.scheduleNextMusicBeat(), intervalMs);
  }

  playMusicBeat(step) {
    if (!this.ctx || this.muted) return;

    // Progressão alegre brasileira: C6/9 -> Am7 -> Dm7 -> G13 (16 semicolcheias)
    const bassPattern = [
      130.81, null, null, 196.0,   // C3 -> G3
      110.0,  null, null, 164.81,  // A2 -> E3
      146.83, null, null, 220.0,   // D3 -> A3
      98.0,   null, 146.83, 123.47 // G2 -> D3 -> B2
    ];

    const melodyPattern = [
      523.25, 659.25, null, 783.99,
      659.25, null, 587.33, 523.25,
      587.33, 698.46, null, 880.0,
      783.99, null, 659.25, 587.33
    ];

    const bassFreq = bassPattern[step];
    if (bassFreq) {
      this.playTone(bassFreq, 'triangle', 0.16, 0, 0.032);
    }

    const melFreq = melodyPattern[step];
    if (melFreq) {
      const pitchMult = this.musicFast ? 1.05946 : 1.0; // Sobe meio tom no modo urgente!
      this.playTone(melFreq * pitchMult, 'sine', 0.12, 0, 0.024);
    }
  }

  playTone(freq, type = 'sine', duration = 0.15, startTime = 0, volume = 0.12, slideFreq = null) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + startTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.playTone(520, 'sine', 0.06, 0, 0.11, 780);
  }

  playDash() {
    this.playTone(220, 'triangle', 0.16, 0, 0.14, 620);
    this.playTone(330, 'sine', 0.12, 0.03, 0.09, 880);
  }

  playBoost() {
    // Som de Turbo Cidadão (Café Expresso / Água de Coco)
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    notes.forEach((n, idx) => {
      this.playTone(n, 'triangle', 0.13, idx * 0.045, 0.13);
    });
  }

  playPickup() {
    this.playTone(440, 'triangle', 0.08, 0.0, 0.15, 587.33);
    this.playTone(587.33, 'triangle', 0.09, 0.06, 0.15, 880);
    this.playTone(880, 'sine', 0.18, 0.12, 0.16, 1174.66);
  }

  playStepComplete() {
    // Carimbada de Etapa Intermediária Concluída!
    this.playTone(150, 'triangle', 0.08, 0.0, 0.2, 70);
    this.playTone(659.25, 'sine', 0.18, 0.06, 0.16);
    this.playTone(987.77, 'sine', 0.28, 0.14, 0.18);
  }

  playSuccess() {
    this.playTone(140, 'triangle', 0.09, 0.0, 0.22, 65);
    this.playTone(1046.5, 'sine', 0.35, 0.07, 0.18);
    this.playTone(1318.5, 'sine', 0.45, 0.16, 0.20);
    this.playTone(1567.98, 'triangle', 0.5, 0.25, 0.16);
    this.playTone(2093.0, 'sine', 0.6, 0.34, 0.14);
  }

  playError() {
    this.playTone(360, 'sawtooth', 0.14, 0.0, 0.09, 280);
    this.playTone(270, 'sawtooth', 0.16, 0.13, 0.09, 200);
    this.playTone(195, 'sawtooth', 0.32, 0.27, 0.10, 125);
  }

  playVoiceMurmur(roleId = 'camara') {
    if (this.muted) return;
    const pitchMap = {
      planalto: 250,
      senado: 215,
      camara: 310,
      stf: 195,
      local: 360
    };
    const base = pitchMap[roleId] || 280;
    for (let i = 0; i < 5; i++) {
      const p = base * (0.85 + Math.random() * 0.38);
      this.playTone(p, 'triangle', 0.065, i * 0.065, 0.08, p * 1.18);
    }
  }

  playHint() {
    this.playTone(784, 'sine', 0.12, 0, 0.12);
    this.playTone(1046.5, 'sine', 0.22, 0.09, 0.12);
    this.playTone(1318.5, 'sine', 0.28, 0.18, 0.10);
  }

  playStep(isSprinting = false) {
    if (this.muted) return;
    const now = performance.now();
    const interval = isSprinting ? 165 : 240;
    if (now - this.lastStepTime < interval) return;
    this.lastStepTime = now;
    const pitch = 190 + Math.random() * 55;
    this.playTone(pitch, 'triangle', 0.04, 0, 0.042, pitch * 0.65);
  }

  playGameOver() {
    this.stopMusic();
    this.playTone(1174.66, 'sine', 0.18, 0.0, 0.16);
    this.playTone(1174.66, 'sine', 0.18, 0.22, 0.16);
    this.playTone(1567.98, 'triangle', 0.55, 0.44, 0.18);
  }
}

window.soundFX = new SoundManager();
