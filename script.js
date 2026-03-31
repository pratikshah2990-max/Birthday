const CONFIG = {
  herName: "My Love",
  loveMessage:
    "Happy Birthday, my love. You make my world softer, brighter, and more beautiful every single day. Thank you for your smile, your kindness, and the way you make ordinary moments feel magical. I hope this year brings you as much joy as you bring into my life. I love you endlessly. 💖",
  stepTitles: [
    "Welcome",
    "Make a wish",
    "Love letter",
    "Memories",
    "Reasons I adore you",
    "Birthday coupons",
    "Final surprises"
  ],
  wishNotes: [
    "May your day be filled with soft smiles, warm hugs, and so much love. ✨",
    "I hope this year gives you every beautiful thing your heart wants. 💗",
    "Today is all about celebrating the sweetest person I know. 🎉"
  ],
  slides: [
    {
      type: "image",
      src: "assets/photos/photo1.jpg",
      caption: "Our first sweet memory"
    },
    {
      type: "image",
      src: "assets/photos/photo2.jpg",
      caption: "Another favorite moment together"
    },
    {
      type: "note",
      caption: "A little love note",
      text: "Every picture with you turns into one of my favorite memories. 💌"
    }
  ]
};

const greetingText = document.getElementById("greetingText");
const typedMessage = document.getElementById("typedMessage");
const messageCard = document.getElementById("messageCard");
const lightCandlesBtn = document.getElementById("lightCandlesBtn");
const surpriseBtn = document.getElementById("surpriseBtn");
const wishBtn = document.getElementById("wishBtn");
const wishText = document.getElementById("wishText");
const cake = document.getElementById("cake");
const fireworks = document.getElementById("fireworks");
const confettiLayer = document.getElementById("confettiLayer");
const secretReveal = document.getElementById("secretReveal");
const musicToggle = document.getElementById("musicToggle");
const bgMusic = document.getElementById("bgMusic");
const floatingItems = document.getElementById("floatingItems");
const slideshow = document.getElementById("slideshow");
const slideCaption = document.getElementById("slideCaption");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");
const shuffleSlidesBtn = document.getElementById("shuffleSlides");
const toggleFrameBtn = document.getElementById("toggleFrame");
const toggleAutoplayBtn = document.getElementById("toggleAutoplay");
const memoryThumbs = document.getElementById("memoryThumbs");
const stepDots = document.getElementById("stepDots");
const stepLabel = document.getElementById("stepLabel");
const navHint = document.getElementById("navHint");
const prevStep = document.getElementById("prevStep");
const nextStep = document.getElementById("nextStep");
const startJourneyBtn = document.getElementById("startJourneyBtn");
const steps = Array.from(document.querySelectorAll(".step-screen"));

let currentStep = 0;
let currentSlide = 0;
let slideTimer;
let isMusicPlaying = false;
let hasTypedMessage = false;
let wishIndex = 0;
let isAutoplayEnabled = true;

function applyPersonalization() {
  greetingText.textContent = `Happy Birthday, ${CONFIG.herName}`;
}

function renderStepDots() {
  stepDots.innerHTML = "";
  CONFIG.stepTitles.forEach((title, index) => {
    const dot = document.createElement("span");
    dot.className = `step-dot ${index === currentStep ? "active" : ""}`;
    dot.title = title;
    stepDots.appendChild(dot);
  });
}

function showStep(index) {
  currentStep = Math.max(0, Math.min(index, steps.length - 1));

  steps.forEach((step, stepIndex) => {
    step.classList.toggle("active", stepIndex === currentStep);
  });

  stepLabel.textContent = `Step ${currentStep + 1} of ${steps.length} · ${CONFIG.stepTitles[currentStep]}`;
  navHint.textContent = `Now viewing: ${CONFIG.stepTitles[currentStep]}`;
  prevStep.disabled = currentStep === 0;
  nextStep.textContent = currentStep === steps.length - 1 ? "Again 💞" : "Next →";
  renderStepDots();

  if (currentStep === 2 && !hasTypedMessage) {
    typeMessage(CONFIG.loveMessage);
    hasTypedMessage = true;
  }

  if (currentStep === 3) {
    startSlideShow();
  }
}

function typeMessage(message) {
  typedMessage.textContent = "";
  let index = 0;
  const timer = setInterval(() => {
    typedMessage.textContent += message[index] || "";
    index += 1;
    if (index > message.length) {
      clearInterval(timer);
    }
  }, 24);
}

function startFloatingHearts() {
  setInterval(() => {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = ["💖", "💕", "✨", "💗"][Math.floor(Math.random() * 4)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${6 + Math.random() * 4}s`;
    floatingItems.appendChild(heart);
    setTimeout(() => heart.remove(), 9000);
  }, 500);
}

function launchFireworks() {
  const colors = ["#ff5fa2", "#9e6bff", "#ffd166", "#ff8fc2"];
  for (let i = 0; i < 14; i += 1) {
    const burst = document.createElement("span");
    burst.className = "firework";
    burst.style.left = `${10 + Math.random() * 80}%`;
    burst.style.top = `${10 + Math.random() * 55}%`;
    burst.style.color = colors[Math.floor(Math.random() * colors.length)];
    fireworks.appendChild(burst);
    setTimeout(() => burst.remove(), 1000);
  }
}

function burstConfetti(x = window.innerWidth / 2, y = 0) {
  const colors = ["#ff5fa2", "#9e6bff", "#ffd166", "#ff99ac", "#ffffff"];
  for (let i = 0; i < 28; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${x + (Math.random() * 120 - 60)}px`;
    piece.style.top = `${y}px`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 1800);
  }
}

function revealSecret(message) {
  if (secretReveal) {
    secretReveal.textContent = message;
  }
}

lightCandlesBtn.addEventListener("click", () => {
  cake.classList.add("lit");
  launchFireworks();
  burstConfetti(window.innerWidth / 2, 80);
  wishText.textContent = `Your candles are glowing, ${CONFIG.herName}. Make the sweetest wish. 🎂`;
});

wishBtn.addEventListener("click", () => {
  wishText.textContent = CONFIG.wishNotes[wishIndex % CONFIG.wishNotes.length];
  wishIndex += 1;
  burstConfetti(window.innerWidth / 2, 110);
});

surpriseBtn.addEventListener("click", () => {
  burstConfetti(window.innerWidth / 2, 60);
  navHint.textContent = `Tiny surprise: You are the best thing that has ever happened to me, ${CONFIG.herName}. 💘`;
});

messageCard.addEventListener("click", (event) => {
  burstConfetti(event.clientX, event.clientY);
});

Array.from(document.querySelectorAll(".secret-heart")).forEach((button) => {
  button.addEventListener("click", (event) => {
    revealSecret(button.dataset.secret || `I love you, ${CONFIG.herName}. 💖`);
    burstConfetti(event.clientX, event.clientY);
  });
});

Array.from(document.querySelectorAll(".sticker-burst")).forEach((button) => {
  button.addEventListener("click", (event) => {
    revealSecret(button.dataset.message || `I love you, ${CONFIG.herName}. 💖`);
    burstConfetti(event.clientX, event.clientY);
  });
});

musicToggle.addEventListener("click", async () => {
  try {
    if (isMusicPlaying) {
      bgMusic.pause();
      musicToggle.textContent = "▶ Music";
      isMusicPlaying = false;
    } else {
      await bgMusic.play();
      musicToggle.textContent = "❚❚ Pause";
      isMusicPlaying = true;
    }
  } catch {
    revealSecret("Add your own MP3 to assets/music/romantic-track.mp3 to play music here. 🎵");
  }
});

function renderSlides() {
  if (!slideshow) return;

  slideshow.innerHTML = "";

  CONFIG.slides.forEach((item, index) => {
    const slide = document.createElement("div");
    slide.className = `slide ${index === currentSlide ? "active" : ""}`;

    if (item.type === "image") {
      slide.innerHTML = `<img src="${item.src}" alt="${item.caption}" loading="lazy" />`;
    } else if (item.type === "video") {
      slide.innerHTML = `<video src="${item.src}" muted autoplay loop playsinline></video>`;
    } else {
      slide.innerHTML = `
        <div class="placeholder-slide">
          <span>💗 <strong>${item.caption}</strong><br /><br />${item.text}</span>
        </div>
      `;
    }

    slideshow.appendChild(slide);
  });

  renderMemoryThumbs();
  updateCaption();
}

function renderMemoryThumbs() {
  if (!memoryThumbs) return;

  memoryThumbs.innerHTML = "";

  CONFIG.slides.forEach((item, index) => {
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = `thumb-btn ${index === currentSlide ? "active" : ""}`;
    thumb.setAttribute("aria-label", `Open memory ${index + 1}`);

    if (item.type === "image") {
      thumb.innerHTML = `<img src="${item.src}" alt="${item.caption}" loading="lazy" /><span>${index + 1}</span>`;
    } else {
      thumb.innerHTML = `<span class="thumb-note">💌</span><span>${index + 1}</span>`;
    }

    thumb.addEventListener("click", () => {
      showSlide(index);
      startSlideShow();
    });

    memoryThumbs.appendChild(thumb);
  });
}

function updateCaption() {
  slideCaption.textContent = CONFIG.slides[currentSlide]?.caption || "Our memories";
}

function updateThumbs() {
  Array.from(document.querySelectorAll(".thumb-btn")).forEach((thumb, index) => {
    thumb.classList.toggle("active", index === currentSlide);
  });
}

function showSlide(index) {
  const slides = Array.from(document.querySelectorAll(".slide"));
  if (!slides.length) return;

  slides[currentSlide].classList.remove("active");
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  updateCaption();
  updateThumbs();
}

function startSlideShow() {
  clearInterval(slideTimer);

  if (!isAutoplayEnabled) {
    return;
  }

  slideTimer = setInterval(() => showSlide(currentSlide + 1), 3500);
}

prevSlide.addEventListener("click", () => {
  showSlide(currentSlide - 1);
  startSlideShow();
});

nextSlide.addEventListener("click", () => {
  showSlide(currentSlide + 1);
  startSlideShow();
});

if (shuffleSlidesBtn) {
  shuffleSlidesBtn.addEventListener("click", () => {
    CONFIG.slides.sort(() => Math.random() - 0.5);
    currentSlide = 0;
    renderSlides();
    startSlideShow();
    revealSecret("Memory order shuffled for an extra cute surprise. ✨");
  });
}

if (toggleFrameBtn) {
  toggleFrameBtn.addEventListener("click", () => {
    slideshow.classList.toggle("fancy-frame");
    toggleFrameBtn.classList.toggle("active-option", slideshow.classList.contains("fancy-frame"));
  });
}

if (toggleAutoplayBtn) {
  toggleAutoplayBtn.addEventListener("click", () => {
    isAutoplayEnabled = !isAutoplayEnabled;
    toggleAutoplayBtn.textContent = isAutoplayEnabled ? "Pause auto 💞" : "Play auto 💞";
    toggleAutoplayBtn.classList.toggle("active-option", !isAutoplayEnabled);
    startSlideShow();
  });
}

prevStep.addEventListener("click", () => showStep(currentStep - 1));
nextStep.addEventListener("click", () => {
  if (currentStep === steps.length - 1) {
    showStep(0);
    burstConfetti(window.innerWidth / 2, 80);
  } else {
    showStep(currentStep + 1);
  }
});
startJourneyBtn.addEventListener("click", () => showStep(1));

window.addEventListener("mousemove", (event) => {
  if (Math.random() > 0.88) {
    const heart = document.createElement("span");
    heart.className = "cursor-heart";
    heart.textContent = "💖";
    heart.style.left = `${event.clientX}px`;
    heart.style.top = `${event.clientY}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 700);
  }
});

applyPersonalization();
renderStepDots();
renderSlides();
startFloatingHearts();
showStep(0);
