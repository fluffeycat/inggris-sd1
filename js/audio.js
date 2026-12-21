/**
 * Audio & Speech Helper for "My Fun English Adventure" (Kelas 1 SD)
 * Uses Web Speech API for clear English pronunciation + Web Audio API for cheerful kid-friendly SFX.
 */

const BookAudio = (() => {
  let audioCtx = null;
  let currentAudio = null;
  let speechEnabled = true;
  let slowMode = false;

  function getCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function stopCurrentSpeech() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (e) {}
      currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function speakFallback(text, lang = 'en-US') {
    if (!('speechSynthesis' in window)) return;
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;
      utter.rate = slowMode ? 0.68 : 0.86;
      utter.pitch = 1.1;

      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length) {
        const preferred =
          voices.find(v => v.lang.startsWith(lang.slice(0, 2)) && /Google|Samantha|Zira|Natural/i.test(v.name)) ||
          voices.find(v => v.lang.startsWith(lang.slice(0, 2)));
        if (preferred) utter.voice = preferred;
      }
      window.speechSynthesis.speak(utter);
    } catch (e) {
      // Gracefully ignore if browser blocks speech
    }
  }

  function speak(text, lang = 'en-US') {
    if (!speechEnabled || !text) return;
    stopCurrentSpeech();

    const manifest = window.AUDIO_MANIFEST;
    const clipPath = manifest && manifest[text];
    if (clipPath) {
      try {
        const audio = new Audio(clipPath);
        audio.playbackRate = slowMode ? 0.78 : 1.0;
        currentAudio = audio;
        audio.play().catch(() => {
          if (currentAudio === audio) currentAudio = null;
          speakFallback(text, lang);
        });
        return;
      } catch (e) {
        // Fall through to Web Speech API
      }
    }

    speakFallback(text, lang);
  }

  function playTone(freq, duration = 0.14, type = 'sine', volume = 0.15, delay = 0) {
    const ctx = getCtx();
    if (!ctx || !speechEnabled) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playPop() {
    playTone(520, 0.08, 'sine', 0.14, 0);
    playTone(720, 0.07, 'sine', 0.10, 0.04);
  }

  function playCorrect() {
    playTone(523.25, 0.12, 'triangle', 0.18, 0);
    playTone(659.25, 0.12, 'triangle', 0.18, 0.1);
    playTone(783.99, 0.22, 'triangle', 0.2, 0.2);
  }

  function playWrong() {
    playTone(280, 0.14, 'sawtooth', 0.08, 0);
    playTone(220, 0.18, 'sawtooth', 0.08, 0.12);
  }

  function playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => playTone(n, 0.18, 'triangle', 0.18, i * 0.11));
  }

  function toggleSound() {
    speechEnabled = !speechEnabled;
    if (!speechEnabled) {
      stopCurrentSpeech();
    }
    return speechEnabled;
  }

  function toggleSlowMode() {
    slowMode = !slowMode;
    return slowMode;
  }

  function isEnabled() {
    return speechEnabled;
  }

  function isSlow() {
    return slowMode;
  }

  // Warm up voices
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
  }

  return {
    speak,
    playPop,
    playCorrect,
    playWrong,
    playFanfare,
    toggleSound,
    toggleSlowMode,
    isEnabled,
    isSlow
  };
})();
