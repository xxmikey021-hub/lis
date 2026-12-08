// ANIMATED PARTICLES
const particles = document.getElementById("particles");

if (particles) {
  for (let i = 0; i < 55; i++) {
    const p = document.createElement("span");

    p.style.cssText = `
      position:absolute;
      width:${Math.random() * 3 + 1}px;
      height:${Math.random() * 3 + 1}px;
      background:#ad80ff;
      border-radius:50%;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      opacity:${Math.random() * 0.6 + 0.2};
      box-shadow:0 0 10px #ad80ff;
      animation:float ${Math.random() * 8 + 5}s linear infinite;
    `;

    particles.appendChild(p);
  }

  const style = document.createElement("style");
  style.textContent = `
    @keyframes float {
      0% { transform:translateY(0); }
      50% { transform:translateY(-35px); }
      100% { transform:translateY(0); }
    }
  `;
  document.head.appendChild(style);
}

// VISITOR COUNTER
try {
  const key = "li-personal-visits";
  const count = Number(localStorage.getItem(key) || 0) + 1;

  localStorage.setItem(key, count);

  document.getElementById("visits").textContent = String(count).padStart(
    3,
    "0"
  );
} catch (e) {
  document.getElementById("visits").textContent = "—";
}

// MUSIC PLAYER
const audio = document.getElementById("audio");
const play = document.getElementById("play");
const input = document.getElementById("musicFile");
const progress = document.getElementById("progress");

let tracks = [];
let current = 0;

input.addEventListener("change", () => {
  tracks.forEach((t) => URL.revokeObjectURL(t.url));

  tracks = Array.from(input.files).map((file) => ({
    name: file.name,
    url: URL.createObjectURL(file)
  }));

  current = 0;

  if (tracks.length) loadTrack();
});

function loadTrack() {
  audio.src = tracks[current].url;

  document.getElementById("trackName").textContent = tracks[current].name;

  document.getElementById("trackStatus").textContent = `Track ${
    current + 1
  } / ${tracks.length}`;

  play.textContent = "▶";
}

play.addEventListener("click", async () => {
  if (!tracks.length) {
    input.click();
    return;
  }

  if (audio.paused) {
    try {
      await audio.play();
      play.textContent = "Ⅱ";
    } catch (e) {
      document.getElementById("trackStatus").textContent =
        "Playback unavailable";
    }
  } else {
    audio.pause();
    play.textContent = "▶";
  }
});

audio.addEventListener("ended", () => {
  current = (current + 1) % tracks.length;
  loadTrack();

  audio
    .play()
    .then(() => {
      play.textContent = "Ⅱ";
    })
    .catch(() => {});
});

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
});

progress.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime = (progress.value / 100) * audio.duration;
  }
});