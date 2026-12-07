(() => {
  const $ = (s) => document.querySelector(s);
  const loader = $("#loader"), percentLabel = $("#loadPercent");
  let percent = 0;
  const timer = setInterval(() => {
    percent = Math.min(100, percent + Math.ceil(Math.random() * 13));
    percentLabel.textContent = `LOADING ${percent}%`;
    if (percent >= 100) clearInterval(timer);
  }, 110);
  window.addEventListener("load", () => setTimeout(() => loader.classList.add("done"), 900));

  const canvas = $("#particles"), ctx = canvas.getContext("2d");
  let particles = [];
  function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + "px"; canvas.style.height = innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({length: Math.min(70, Math.floor(innerWidth / 18))}, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 1.6 + .3,
      v: Math.random() * .35 + .08, a: Math.random() * .5 + .12
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of particles) {
      p.y -= p.v; if (p.y < 0) { p.y = innerHeight; p.x = Math.random() * innerWidth; }
      ctx.fillStyle = `rgba(125,255,166,${p.a})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  resize(); addEventListener("resize", resize); draw();

  $("#menuToggle").addEventListener("click", () => $(".nav").classList.toggle("open"));
  document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => $(".nav").classList.remove("open")));

  let soundOn = false, audioCtx;
  function tone(freq = 520, duration = .055) {
    if (!soundOn) return;
    try {
      audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = "sine"; osc.frequency.value = freq; gain.gain.setValueAtTime(.025, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001, audioCtx.currentTime + duration);
      osc.connect(gain); gain.connect(audioCtx.destination); osc.start(); osc.stop(audioCtx.currentTime + duration);
    } catch (_) {}
  }
  $("#soundToggle").addEventListener("click", () => {
    soundOn = !soundOn; $("#soundToggle").innerHTML = `♫ <span>${soundOn ? "ON" : "OFF"}</span>`;
    if (soundOn) tone(660, .09);
  });
  document.addEventListener("click", e => { if (e.target.closest("a,button")) tone(470, .045); });
})();
