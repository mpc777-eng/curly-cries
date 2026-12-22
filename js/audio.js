/* Web Audio + Web Speech, unlocked from the first Play tap for iPad Safari. */
(function () {
  const SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

  const AudioEngine = {
    ctx: null,
    master: null,
    muted: sessionStorage.getItem('curly-muted') === '1',
    unlocked: false,
    speechUnlocked: false,
    lullabyOn: false,
    _lullabyTimer: 0,
    _lullabyId: 0,
    voice: null,

    unlock() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && !this.ctx) {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.72;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx && this.ctx.state !== 'running') {
        this.ctx.resume().catch(function () {});
      }
      if (this.ctx && !this.unlocked) {
        const buf = this.ctx.createBuffer(1, 1, this.ctx.sampleRate);
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.connect(this.ctx.destination);
        src.start(0);
      }
      // HTML audio switches iOS into a playback session so sound can play.
      try {
        const el = new Audio(SILENT_WAV);
        el.playsInline = true;
        const p = el.play();
        if (p && p.catch) p.catch(function () {});
      } catch (e) {}
      this.unlocked = true;
      this.pickVoice();
      if (window.speechSynthesis) {
        try {
          window.speechSynthesis.getVoices();
          window.speechSynthesis.resume();
          if (!this.speechUnlocked) {
            const warm = new SpeechSynthesisUtterance(' ');
            warm.volume = 0;
            warm.rate = 1;
            window.speechSynthesis.speak(warm);
          }
        } catch (e) {}
        this.speechUnlocked = true;
      }
    },

    pickVoice() {
      if (!window.speechSynthesis) return;
      const voices = window.speechSynthesis.getVoices() || [];
      const en = voices.filter(function (v) { return /^en/i.test(v.lang); });
      this.voice = en.find(function (v) {
        return /samantha|karen|moira|serena|fiona|google uk english female|female/i.test(v.name);
      }) || en[0] || null;
    },

    setMuted(muted) {
      this.muted = !!muted;
      sessionStorage.setItem('curly-muted', this.muted ? '1' : '0');
      if (this.master && this.ctx) {
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setTargetAtTime(this.muted ? 0 : 0.72, now, 0.03);
      }
      if (this.muted && window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
    },

    toggleMute() {
      this.setMuted(!this.muted);
      return this.muted;
    },

    tone(opts) {
      if (!this.ctx || !this.master) return;
      const t = this.ctx.currentTime + (opts.delay || 0);
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = opts.type || 'sine';
      o.frequency.setValueAtTime(opts.freq, t);
      if (opts.to) o.frequency.exponentialRampToValueAtTime(Math.max(40, opts.to), t + opts.dur);
      if (opts.vibrato) {
        const lfo = this.ctx.createOscillator();
        const lg = this.ctx.createGain();
        lfo.frequency.value = 6;
        lg.gain.value = 10;
        lfo.connect(lg);
        lg.connect(o.frequency);
        lfo.start(t);
        lfo.stop(t + opts.dur + 0.05);
      }
      const peak = opts.gain == null ? 0.1 : opts.gain;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur);
      o.connect(g);
      g.connect(this.master);
      o.start(t);
      o.stop(t + opts.dur + 0.03);
    },

    noise(opts) {
      if (!this.ctx || !this.master) return;
      const dur = opts.dur || 0.1;
      const n = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
      const buf = this.ctx.createBuffer(1, n, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = opts.freq || 700;
      filter.Q.value = 0.8;
      const g = this.ctx.createGain();
      const t = this.ctx.currentTime + (opts.delay || 0);
      g.gain.setValueAtTime(opts.gain || 0.05, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(this.master);
      src.start(t);
      src.stop(t + dur + 0.02);
    },

    later(ms, fn) {
      window.setTimeout(fn, ms);
    },

    jingle() {
      [523, 659, 784, 1046].forEach((f, i) => {
        this.tone({ freq: f, dur: 0.22, type: 'sine', gain: 0.07, delay: i * 0.1 });
      });
    },

    squeak() {
      this.tone({ freq: 740, dur: 0.09, type: 'sine', gain: 0.16, to: 1280 });
      this.tone({ freq: 880, dur: 0.1, type: 'sine', gain: 0.12, to: 1500, delay: 0.1 });
    },

    boing() {
      this.tone({ freq: 280, dur: 0.22, type: 'sine', gain: 0.18, to: 140 });
    },

    quack() {
      this.tone({ freq: 700, dur: 0.08, type: 'triangle', gain: 0.1, to: 400 });
      this.tone({ freq: 640, dur: 0.1, type: 'triangle', gain: 0.08, to: 360, delay: 0.12 });
    },

    hug() {
      this.tone({ freq: 220, dur: 0.28, type: 'sine', gain: 0.12, to: 160 });
      this.tone({ freq: 330, dur: 0.28, type: 'sine', gain: 0.05, to: 240 });
    },

    playToy(id) {
      if (id === 'bone') this.squeak();
      else if (id === 'ball') this.boing();
      else if (id === 'duck') this.quack();
      else this.hug();
    },

    giggle() {
      [620, 780, 700, 880].forEach((f, i) => {
        this.tone({ freq: f, dur: 0.06, type: 'sine', gain: 0.07, to: f * 1.15, delay: i * 0.07 });
      });
    },

    whimper() {
      [520, 490, 450].forEach((f, i) => {
        this.tone({ freq: f, dur: 0.42, type: 'sine', gain: 0.055, to: f - 70, vibrato: true, delay: i * 0.55 });
      });
    },

    bark() {
      this.tone({ freq: 380, dur: 0.09, type: 'sine', gain: 0.14, to: 220 });
      this.noise({ dur: 0.07, gain: 0.04, freq: 900 });
      this.tone({ freq: 420, dur: 0.1, type: 'sine', gain: 0.12, to: 240, delay: 0.16 });
      this.noise({ dur: 0.07, gain: 0.035, freq: 1000, delay: 0.16 });
    },

    chime() {
      [659, 784, 988].forEach((f, i) => {
        this.tone({ freq: f, dur: 0.38, type: 'sine', gain: 0.06, delay: i * 0.09 });
      });
    },

    softPop() {
      this.tone({ freq: 500, dur: 0.14, type: 'sine', gain: 0.08, to: 260 });
    },

    munch() {
      this.noise({ dur: 0.08, gain: 0.045, freq: 420 });
      this.tone({ freq: 180, dur: 0.07, type: 'triangle', gain: 0.05, to: 120 });
    },

    startLullaby() {
      if (this.lullabyOn) return;
      this.lullabyOn = true;
      const id = ++this._lullabyId;
      const phrase = [523, 587, 659, 784, 659, 587, 523, 440, 494, 523];
      const step = () => {
        if (!this.lullabyOn || id !== this._lullabyId || !this.ctx) return;
        phrase.forEach((f, i) => {
          this.tone({ freq: f, dur: 0.55, type: 'sine', gain: 0.035, delay: i * 0.42 });
        });
        this._lullabyTimer = window.setTimeout(step, phrase.length * 420 + 500);
      };
      step();
    },

    stopLullaby() {
      this.lullabyOn = false;
      window.clearTimeout(this._lullabyTimer);
    }
  };

  if (window.speechSynthesis) {
    window.speechSynthesis.addEventListener('voiceschanged', function () {
      AudioEngine.pickVoice();
    });
    window.setInterval(function () {
      try {
        if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
          window.speechSynthesis.pause();
          window.speechSynthesis.resume();
        }
      } catch (e) {}
    }, 10000);
  }

  window.CurlyAudio = AudioEngine;
})();
