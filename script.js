/*
 * Personaliza este regalo en CONFIG: fecha, fotos, dedicatoria, carta y deseos.
 * Coloca los audios indicados en la carpeta assets (consulta README.md).
 */
const CONFIG = {
  // Fecha ISO local (AAAA-MM-DD); también alimenta el contador de días.
  FECHA_CONOCIMOS: "2024-03-15",
  FOTOS: {
    you: "assets/tu-foto.jpg",
    friend: "assets/foto-de-ella.jpg",
    memory1: "assets/recuerdo-1.jpg",
    memory2: "assets/recuerdo-2.jpg",
    memory3: "assets/recuerdo-3.jpg",
    memory4: "assets/recuerdo-4.jpg",
    memory5: "assets/recuerdo-5.jpg",
    memory6: "assets/recuerdo-6.jpg"
  },
  CARTA: "Gracias por llenar mis días de risas, cariño y momentos que guardo como tesoros. Ojalá nunca te falten motivos para soñar en grande. ¡Te quiero mucho!",
  TU_NOMBRE: "Tu nombre",
  DESEOS: [
    "Seguir coleccionando aventuras juntas",
    "Reírnos hasta que nos duela la barriga",
    "Animarnos a perseguir cada sueño",
    "Estar ahí en los días grandes y pequeños",
    "Que nunca nos falte una canción"
  ],
  AUDIO_CUMPLEANOS: "assets/cancion-de-cumpleanos.mp3",
  AUDIO_FONDO: "assets/musica-de-fondo.mp3"
};

const dateOnly = (isoDate) => {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
};

function updateMeetingDetails() {
  const date = dateOnly(CONFIG.FECHA_CONOCIMOS);
  if (Number.isNaN(date.getTime())) {
    throw new Error("CONFIG.FECHA_CONOCIMOS debe tener el formato AAAA-MM-DD.");
  }
  document.querySelector("#meeting-date").textContent = new Intl.DateTimeFormat("es", {
    day: "numeric", month: "long", year: "numeric"
  }).format(date);

  const today = new Date();
  const todayLocal = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const days = Math.max(0, Math.floor((todayLocal - date) / 86400000));
  document.querySelector("#days-together").textContent = days.toLocaleString("es");

  const updateClock = () => {
    document.querySelector("#live-time").textContent = new Intl.DateTimeFormat("es", {
      hour: "2-digit", minute: "2-digit", second: "2-digit"
    }).format(new Date());
  };
  updateClock();
  window.setInterval(updateClock, 1000);
}

function setupPhotos() {
  document.querySelectorAll("img[data-photo]").forEach((image) => {
    const source = CONFIG.FOTOS[image.dataset.photo];
    if (!source) return;
    image.addEventListener("load", () => image.classList.add("is-loaded"), { once: true });
    image.addEventListener("error", () => image.classList.add("is-missing"), { once: true });
    image.src = source;
    if (image.complete && image.naturalWidth > 0) image.classList.add("is-loaded");
  });
}

function setupWishes() {
  const grid = document.querySelector("#wishes-grid");
  CONFIG.DESEOS.forEach((wish) => {
    const bubble = document.createElement("article");
    bubble.className = "wish";
    const star = document.createElement("span");
    star.className = "wish-star";
    star.setAttribute("aria-hidden", "true");
    star.textContent = "✧";
    const text = document.createElement("p");
    text.textContent = wish;
    bubble.append(star, text);
    grid.append(bubble);
  });
}

function setupLetter() {
  const dialog = document.querySelector("#letter-dialog");
  document.querySelector("#letter-message").textContent = CONFIG.CARTA;
  document.querySelector("#letter-sender").textContent = CONFIG.TU_NOMBRE;
  document.querySelector("#dedication-name").textContent = `— ${CONFIG.TU_NOMBRE}`;
  document.querySelector("#frog-button").addEventListener("click", () => {
    if (!dialog.open) dialog.showModal();
  });
  const close = () => dialog.close();
  document.querySelector("#close-letter").addEventListener("click", close);
  document.querySelector("#close-letter-bottom").addEventListener("click", close);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });
}

function setupNavigation() {
  const menuButton = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#site-nav");
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }));
}

function setupAudio() {
  const toggle = document.querySelector("#sound-toggle");
  const background = document.querySelector("#background-audio");
  const birthday = document.querySelector("#birthday-audio");
  const status = document.querySelector("#cake-status");
  background.src = CONFIG.AUDIO_FONDO;
  birthday.src = CONFIG.AUDIO_CUMPLEANOS;
  toggle.addEventListener("click", async () => {
    if (background.paused) {
      try {
        await background.play();
        toggle.setAttribute("aria-pressed", "true");
        toggle.innerHTML = "♫ <span>Silenciar</span>";
      } catch (error) {
        status.textContent = "No se pudo reproducir la música de fondo. Comprueba el archivo local en assets.";
        console.error("No se pudo iniciar la música de fondo:", error);
      }
    } else {
      background.pause();
      toggle.setAttribute("aria-pressed", "false");
      toggle.innerHTML = "♫ <span>Música</span>";
    }
  });
  birthday.addEventListener("error", () => {
    status.textContent = "No se encontró el audio de cumpleaños. Añádelo como assets/cancion-de-cumpleanos.mp3.";
  });
  return { birthday, status };
}

function setupCake(audio, status) {
  const button = document.querySelector("#cake-button");
  const stage = document.querySelector("#cake-stage");
  let timers = [];
  let confettiUntil = 0;
  let animationId;
  const reset = () => {
    timers.forEach(window.clearTimeout);
    timers = [];
    stage.classList.remove("is-building", "is-built");
    button.disabled = false;
    button.querySelector("span").textContent = "Comenzar la sorpresa";
  };
  audio.addEventListener("ended", () => {
    confettiUntil = 0;
  });

  button.addEventListener("click", async () => {
    reset();
    void stage.offsetWidth;
    stage.classList.add("is-building");
    button.disabled = true;
    button.querySelector("span").textContent = "¡Pide un deseo!";
    confettiUntil = performance.now() + 5500;
    status.textContent = "¡Que empiece la celebración!";
    try {
      audio.currentTime = 0;
      await audio.play();
      confettiUntil = Number.POSITIVE_INFINITY;
      status.textContent = "♪ Las Mañanitas están sonando";
    } catch (error) {
      status.textContent = "El pastel se está preparando. Añade el audio local a assets para escuchar la canción.";
      console.warn("El audio de cumpleaños no está disponible:", error);
    }
    timers.push(window.setTimeout(() => {
      stage.classList.remove("is-building");
      stage.classList.add("is-built");
      button.disabled = false;
      button.querySelector("span").textContent = "Repetir la sorpresa";
    }, 2550));
  });

  const canvas = document.querySelector("#atmosphere");
  const context = canvas.getContext("2d");
  const particles = [];
  let width = 0;
  let height = 0;
  const resize = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * scale);
    canvas.height = Math.floor(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
  };
  const seed = () => {
    while (particles.length < 48) {
      particles.push({
        x: Math.random() * Math.max(width, 1),
        y: Math.random() * Math.max(height, 1),
        size: Math.random() * 2 + 1,
        speed: Math.random() * .28 + .08,
        phase: Math.random() * Math.PI * 2
      });
    }
  };
  const draw = (time) => {
    context.clearRect(0, 0, width, height);
    seed();
    particles.forEach((particle) => {
      particle.y -= particle.speed;
      particle.x += Math.sin(time / 1200 + particle.phase) * .16;
      if (particle.y < -10) {
        particle.y = height + 10;
        particle.x = Math.random() * width;
      }
      const alpha = .25 + (Math.sin(time / 500 + particle.phase) + 1) * .28;
      context.fillStyle = `rgba(255, 223, 142, ${alpha})`;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fill();
    });
    if (time < confettiUntil) {
      if (Math.random() < .42) {
        particles.push({
          x: Math.random() * width, y: -8, size: Math.random() * 4 + 2,
          speed: Math.random() * 2 + 1, phase: Math.random() * Math.PI * 2, confetti: true
        });
      }
      particles.filter((particle) => particle.confetti).forEach((particle) => {
        particle.y += particle.speed;
        particle.x += Math.sin(time / 180 + particle.phase) * 1.1;
        context.fillStyle = ["#f1d899", "#c9b9d5", "#b6c183", "#fff4d6"][Math.floor(particle.phase * 4) % 4];
        context.fillRect(particle.x, particle.y, particle.size, particle.size * 1.7);
      });
      for (let index = particles.length - 1; index >= 48; index -= 1) {
        if (particles[index].y > height + 12) particles.splice(index, 1);
      }
    } else if (particles.length > 48) {
      particles.splice(48);
    }
    animationId = window.requestAnimationFrame(draw);
  };
  resize();
  window.addEventListener("resize", resize);
  animationId = window.requestAnimationFrame(draw);
  window.addEventListener("pagehide", () => {
    window.cancelAnimationFrame(animationId);
    window.removeEventListener("resize", resize);
  }, { once: true });
}

updateMeetingDetails();
setupPhotos();
setupWishes();
setupLetter();
setupNavigation();
const audioControls = setupAudio();
setupCake(audioControls.birthday, audioControls.status);
