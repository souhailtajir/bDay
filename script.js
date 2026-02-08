// ========== ELEMENTS ==========
const cakeImage = document.getElementById("cakeImage");
const cardOverlay = document.querySelector(".card-overlay");
const messageCard = document.getElementById("messageCard");
const closeBtn = document.getElementById("closeBtn");
const cardMessage = document.querySelector(".card-message");
const tapHint = document.querySelector(".tap-hint");

// Birthday message
const birthdayMessage = `Happy Birthday! 🎉

You're one of my favs, which seems weird cause we haven't met yet!

But on my life i mean it whenever i talk to you it makes my day.

Have a good day! 🎂💖

Hope you die 

Love you <3`;

// ========== OPEN CARD ==========
function openCard() {
  // Show overlay
  cardOverlay.classList.add("active");

  // Trigger card animation
  messageCard.classList.add("opening");
  messageCard.classList.add("active");

  // Start typewriter effect after pop animation (0.6s)
  setTimeout(() => {
    typewriterEffect(birthdayMessage, cardMessage, 40);
    spawnConfetti();
  }, 600);

  // Hide hint
  tapHint.style.opacity = "0";
  tapHint.style.pointerEvents = "none";
}

// ========== CLOSE CARD ==========
function closeCard() {
  messageCard.classList.remove("opening");
  messageCard.classList.remove("active");
  cardOverlay.classList.remove("active");

  // Clear message
  cardMessage.textContent = "";

  // Show hint again
  tapHint.style.opacity = "1";
  tapHint.style.pointerEvents = "auto";
}

// ========== TYPEWRITER EFFECT ==========
function typewriterEffect(text, element, speed = 40) {
  element.textContent = ""; // Clear previous text
  let index = 0;

  function type() {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      index++;
      setTimeout(type, speed);
    }
  }

  type();
}

// ========== CONFETTI ==========
function spawnConfetti() {
  const confettiArea = messageCard.querySelector(".confetti-area");
  const confettiPieces = ["🎉", "🎂", "✨", "💖", "🌸", "🎈", "⭐", "🎁"];
  const count = 25;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.textContent =
        confettiPieces[Math.floor(Math.random() * confettiPieces.length)];

      const x = Math.random() * 100;
      const y = -20;
      const duration = 2 + Math.random() * 1;
      const delay = Math.random() * 0.3;
      const spin = Math.random() * 360;

      piece.style.left = x + "%";
      piece.style.top = y + "%";
      piece.style.opacity = "1";
      piece.style.animation = `confettiFall ${duration}s linear ${delay}s forwards`;
      piece.style.transform = `rotate(${spin}deg)`;

      confettiArea.appendChild(piece);
    }, i * 30);
  }
}

// ========== EVENT LISTENERS ==========
cakeImage.addEventListener("click", openCard);
closeBtn.addEventListener("click", closeCard);
cardOverlay.addEventListener("click", (e) => {
  if (e.target === cardOverlay) closeCard();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCard();
});

// ========== CONFETTI KEYFRAME ANIMATION ==========
const style = document.createElement("style");
style.textContent = `
  @keyframes confettiFall {
    0% {
      transform: translateY(0) rotateZ(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(100vh) rotateZ(720deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
