let ctx = new (window.AudioContext || window.webkitAudioContext)();

function playDrum(freq) {
  let osc = ctx.createOscillator();
  let gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.6, ctx.currentTime + 0.15);

  gain.gain.setValueAtTime(1, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.3);

  if (navigator.vibrate) navigator.vibrate(30);
}

function playLeft() { playDrum(150); }
function playRight() { playDrum(220); }
