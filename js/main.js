document.addEventListener("DOMContentLoaded", () => {
  const pre = document.querySelector("#preloader");
  const enter = document.querySelector("#enterBtn");
  const opening = document.querySelector("#opening");
  const invitation = document.querySelector("#invitation");

  // Música: se inicia únicamente como consecuencia del clic del usuario en "Entrar".
  const music = document.querySelector("#bgMusic");
  const musicToggle = document.querySelector("#musicToggle");

  function startMusicFromUserGesture() {
    if (!music) return;
    music.volume = 0.72;
    const promise = music.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(() => {
        // Algunos navegadores pueden bloquear la reproducción; el botón permitirá reintentarlo.
      });
    }
  }

  function updateMusicButton() {
    if (!musicToggle || !music) return;
    const playing = !music.paused;
    musicToggle.classList.toggle("is-playing", playing);
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicToggle.setAttribute("aria-label", playing ? "Pausar música" : "Reproducir música");
    musicToggle.setAttribute("title", playing ? "Pausar música" : "Reproducir música");
    musicToggle.querySelector(".music-label").textContent = playing ? "Música" : "Reproducir";
  }

  music?.addEventListener("play", updateMusicButton);
  music?.addEventListener("pause", updateMusicButton);

  musicToggle?.addEventListener("click", () => {
    if (!music) return;
    if (music.paused) {
      music.volume = 0.72;
      music.play().catch(() => {});
    } else {
      music.pause();
    }
  });

  setTimeout(() => pre?.classList.add("hide"), 350);

  enter?.addEventListener("click", () => {
    // Importante: play() ocurre dentro del gesto del usuario para que funcione en móviles.
    startMusicFromUserGesture();

    opening?.classList.add("opened");
    setTimeout(() => {
      if (opening) opening.style.display = "none";
      invitation?.classList.add("open");
      window.scrollTo({ top: 0, behavior: "smooth" });
      updateMusicButton();
    }, 650);
  });

  // Cuenta regresiva general, si existe en alguna versión de la página.
  const target = new Date(CONFIG.eventDate).getTime();
  const $ = id => document.getElementById(id);

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) return;

    const s = Math.floor(diff / 1000);
    const days = $("days");
    const hours = $("hours");
    const minutes = $("minutes");
    const seconds = $("seconds");

    if (days) days.textContent = String(Math.floor(s / 86400)).padStart(2, "0");
    if (hours) hours.textContent = String(Math.floor((s % 86400) / 3600)).padStart(2, "0");
    if (minutes) minutes.textContent = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    if (seconds) seconds.textContent = String(s % 60).padStart(2, "0");
  }

  tick();
  setInterval(tick, 1000);
});
