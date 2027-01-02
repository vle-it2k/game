(function () {
  const STORAGE_KEY = "game_sound_enabled";
  let ctx = null;
  let masterFilter = null;
  let masterGain = null;
  let enabled = localStorage.getItem(STORAGE_KEY) !== "false";
  let currentBgm = null;
  let bgmTimer = null;
  let activeAmbientNodes = [];
  let bgmStep = 0;

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      // Low-pass filter so all sounds stay warm and never pierce the ears
      masterFilter = ctx.createBiquadFilter();
      masterFilter.type = "lowpass";
      masterFilter.frequency.value = 950;
      masterFilter.Q.value = 0.5;
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.85;
      masterFilter.connect(masterGain);
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function isHomeVisible() {
    const home = document.querySelector(".home-screen");
    return Boolean(home && !home.classList.contains("hidden"));
  }

  function playTone(freq, duration, type = "sine", volume = 0.035, delay = 0, slideTo = null) {
    const audio = ensureContext();
    if (!audio || !enabled || !masterFilter) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.03, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(masterFilter);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  // Soft, slow, low-volume ambient pads (no fast repetitive chiptune melodies)
  const AMBIENT_CHORDS = {
    arena: {
      intervalMs: 3600,
      vol: 0.011,
      chords: [
        [146.83, 220.0], // D3, A3
        [130.81, 196.0], // C3, G3
        [110.0, 164.81], // A2, E3
        [130.81, 196.0], // C3, G3
      ],
    },
    tower: {
      intervalMs: 4200,
      vol: 0.01,
      chords: [
        [110.0, 164.81], // A2, E3
        [98.0, 146.83],  // G2, D3
        [103.83, 155.56],// G#2, D#3
        [110.0, 164.81], // A2, E3
      ],
    },
  };

  function playAmbientChord(freqs, durationSec, vol) {
    const audio = ensureContext();
    if (!audio || !enabled || !masterFilter) return;
    const now = audio.currentTime;
    freqs.forEach((freq) => {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + durationSec * 0.35);
      gain.gain.linearRampToValueAtTime(vol * 0.85, now + durationSec * 0.7);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
      osc.connect(gain);
      gain.connect(masterFilter);
      osc.start(now);
      osc.stop(now + durationSec + 0.05);
      const entry = { osc, gain };
      activeAmbientNodes.push(entry);
      osc.onended = () => {
        const idx = activeAmbientNodes.indexOf(entry);
        if (idx >= 0) activeAmbientNodes.splice(idx, 1);
      };
    });
  }

  function stopBgm() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
    if (ctx) {
      const now = ctx.currentTime;
      activeAmbientNodes.forEach(({ osc, gain }) => {
        try {
          gain.gain.cancelScheduledValues(now);
          gain.gain.setTargetAtTime(0.0001, now, 0.06);
          osc.stop(now + 0.2);
        } catch (_) {}
      });
    }
    activeAmbientNodes = [];
    currentBgm = null;
  }

  function playBgm(mode) {
    if (mode === "home" || isHomeVisible()) {
      stopBgm();
      return;
    }
    if (!enabled || !AMBIENT_CHORDS[mode]) {
      stopBgm();
      return;
    }
    if (currentBgm === mode && bgmTimer) return;
    stopBgm();
    currentBgm = mode;
    const preset = AMBIENT_CHORDS[mode];
    bgmStep = 0;

    const trigger = () => {
      if (!enabled || isHomeVisible() || document.hidden) {
        stopBgm();
        return;
      }
      if (!ctx || ctx.state !== "running") return;
      const chord = preset.chords[bgmStep % preset.chords.length];
      playAmbientChord(chord, preset.intervalMs / 1000, preset.vol);
      bgmStep++;
    };

    trigger();
    bgmTimer = setInterval(trigger, preset.intervalMs);
  }

  function playSfx(type) {
    if (!enabled) return;
    switch (type) {
      case "ui":
        playTone(460, 0.045, "sine", 0.028, 0, 520);
        break;
      case "attack":
        playTone(260, 0.07, "triangle", 0.032, 0, 140);
        break;
      case "hit":
        playTone(140, 0.08, "sine", 0.04, 0, 75);
        break;
      case "ultimate":
        playTone(240, 0.14, "triangle", 0.04, 0, 420);
        playTone(392, 0.22, "sine", 0.038, 0.1, 523.25);
        break;
      case "gacha":
        [392.0, 493.88, 587.33, 783.99].forEach((n, i) => {
          playTone(n, 0.16, "sine", 0.036, i * 0.08);
        });
        break;
      case "win":
        [392.0, 493.88, 587.33, 783.99].forEach((n, i) => {
          playTone(n, 0.22, "triangle", 0.035, i * 0.12);
        });
        break;
      case "lose":
        [329.63, 293.66, 261.63, 220.0].forEach((n, i) => {
          playTone(n, 0.24, "sine", 0.032, i * 0.14);
        });
        break;
    }
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    localStorage.setItem(STORAGE_KEY, String(enabled));
    if (!enabled) {
      stopBgm();
    } else {
      ensureContext();
    }
    return enabled;
  }

  function unlock() {
    ensureContext();
    if (enabled && currentBgm && !isHomeVisible() && !bgmTimer) {
      playBgm(currentBgm);
    }
  }

  function watchHomeScreen() {
    const home = document.querySelector(".home-screen");
    if (!home) return;
    const observer = new MutationObserver(() => {
      if (isHomeVisible()) {
        stopBgm();
      }
    });
    observer.observe(home, { attributes: true, attributeFilter: ["class", "style"] });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchHomeScreen);
  } else {
    watchHomeScreen();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopBgm();
  });

  window.addEventListener("pointerdown", unlock, { passive: true });
  window.addEventListener("keydown", unlock, { passive: true });
  document.addEventListener(
    "click",
    (e) => {
      if (e.target && e.target.closest("button, [role='button']")) {
        playSfx("ui");
      }
    },
    true
  );

  window.GameSound = {
    isEnabled: () => enabled,
    setEnabled,
    toggle: () => setEnabled(!enabled),
    playBgm,
    stopBgm,
    playSfx,
  };
})();
