// audio.js — live-synthesized devotional instrumental (raga Bhairav flavour).
// No external files: a warm harmonium-style drone + soft plucked melody + light echo.
// Exposes window.makeScore() -> controller { ensure, play, pause, restart, setMuted, dispose }.

window.makeScore = function makeScore() {
  let ctx = null;
  let master = null, masterLP = null;
  let delay = null, delayGain = null, wet = null;
  let droneNodes = [];
  let timer = null;
  let nextTime = 0;
  let idx = 0;
  let running = false;
  let muted = false;

  // Raga Bhairav (C tonic): S r G M P d N S — devotional, warm.
  const N = {
    C3: 130.81, C4: 261.63, Db4: 277.18, E4: 329.63, F4: 349.23,
    G4: 392.00, Ab4: 415.30, B4: 493.88, C5: 523.25,
  };
  // gentle ascending/descending phrase, [freq, durationSeconds]
  const phrase = [
    [N.C4, 1.3], [N.Db4, 0.8], [N.E4, 1.2], [N.F4, 1.0], [N.G4, 1.7],
    [N.F4, 0.8], [N.E4, 1.2], [N.Db4, 1.0], [N.C4, 2.0],
    [N.E4, 1.0], [N.F4, 1.0], [N.G4, 1.3], [N.Ab4, 1.5], [N.G4, 1.0],
    [N.F4, 1.2], [N.E4, 1.7],
    [N.G4, 1.0], [N.Ab4, 1.0], [N.B4, 1.3], [N.C5, 2.1], [N.B4, 1.0],
    [N.Ab4, 1.2], [N.G4, 1.6], [N.F4, 1.0], [N.E4, 1.2], [N.Db4, 1.0], [N.C4, 2.6],
  ];

  function ensure() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();

    master = ctx.createGain();
    master.gain.value = 0.0001;
    masterLP = ctx.createBiquadFilter();
    masterLP.type = 'lowpass';
    masterLP.frequency.value = 3400;
    master.connect(masterLP);
    masterLP.connect(ctx.destination);

    // feedback echo for melody
    delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.34;
    delayGain = ctx.createGain();
    delayGain.gain.value = 0.3;
    wet = ctx.createGain();
    wet.gain.value = 0.22;
    delay.connect(delayGain);
    delayGain.connect(delay);
    delay.connect(wet);
    wet.connect(master);

    // harmonium-style drone: tonic + fifth, detuned, slow shimmer
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.05;
    const droneLP = ctx.createBiquadFilter();
    droneLP.type = 'lowpass';
    droneLP.frequency.value = 900;
    droneGain.connect(droneLP);
    droneLP.connect(master);

    [N.C3, N.C3 * 1.5 /*G*/, N.C4].forEach((f, i) => {
      const o1 = ctx.createOscillator();
      o1.type = 'sine'; o1.frequency.value = f; o1.detune.value = -4;
      const o2 = ctx.createOscillator();
      o2.type = 'triangle'; o2.frequency.value = f; o2.detune.value = 5;
      const g = ctx.createGain(); g.gain.value = i === 2 ? 0.35 : 0.6;
      o1.connect(g); o2.connect(g); g.connect(droneGain);
      // slow tremolo
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.12 + i * 0.05;
      const lfoG = ctx.createGain(); lfoG.gain.value = 0.18;
      lfo.connect(lfoG); lfoG.connect(g.gain);
      o1.start(); o2.start(); lfo.start();
      droneNodes.push(o1, o2, lfo);
    });
  }

  function playNote(freq, t, dur) {
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = freq;
    const o2 = ctx.createOscillator(); // soft sub
    o2.type = 'sine';
    o2.frequency.value = freq / 2;
    const g = ctx.createGain();
    const peak = 0.16;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur * 1.15);
    const g2 = ctx.createGain();
    g2.gain.value = 0.4;
    o2.connect(g2); g2.connect(g);
    o.connect(g);
    g.connect(master);
    g.connect(delay);
    o.start(t); o2.start(t);
    o.stop(t + dur * 1.2); o2.stop(t + dur * 1.2);
  }

  function scheduler() {
    if (!running) return;
    while (nextTime < ctx.currentTime + 0.25) {
      const [f, d] = phrase[idx % phrase.length];
      playNote(f, nextTime, d);
      nextTime += d;
      idx++;
    }
    timer = setTimeout(scheduler, 50);
  }

  function play() {
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    const target = muted ? 0.0001 : 0.22;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
    master.gain.linearRampToValueAtTime(target, ctx.currentTime + 0.9);
    if (!running) {
      running = true;
      nextTime = Math.max(nextTime, ctx.currentTime + 0.08);
      scheduler();
    }
  }

  function pause() {
    if (!ctx) return;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
    running = false;
    if (timer) { clearTimeout(timer); timer = null; }
  }

  function restart() {
    idx = 0;
    if (ctx) nextTime = ctx.currentTime + 0.05;
  }

  function setMuted(m) {
    muted = m;
    if (!ctx) return;
    const target = m ? 0.0001 : (running ? 0.22 : 0.0001);
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(target, ctx.currentTime + 0.3);
  }

  function dispose() {
    if (timer) clearTimeout(timer);
    running = false;
    try { droneNodes.forEach(n => n.stop()); } catch (e) {}
    if (ctx) ctx.close();
    ctx = null;
  }

  return { ensure, play, pause, restart, setMuted, dispose };
};
