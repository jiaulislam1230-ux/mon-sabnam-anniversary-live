const photoInput = document.getElementById("photoInput");
const photo = document.getElementById("couplePhoto");
const placeholder = document.getElementById("photoPlaceholder");

photoInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    photo.src = reader.result;
    photo.classList.add("visible");
    placeholder.style.display = "none";
  };
  reader.readAsDataURL(file);
});

const petals = document.querySelector(".petals");
for (let i = 0; i < 16; i++) {
  const petal = document.createElement("i");
  petal.style.cssText = `
    position: fixed;
    z-index: 1;
    left: ${Math.random() * 100}vw;
    top: -20px;
    width: ${7 + Math.random() * 8}px;
    height: ${10 + Math.random() * 10}px;
    border-radius: 90% 10% 90% 10%;
    background: rgba(229, 143, 170, ${0.32 + Math.random() * 0.35});
    pointer-events: none;
    animation: fall ${7 + Math.random() * 8}s linear ${Math.random() * -12}s infinite;
  `;
  petals.appendChild(petal);
}

const style = document.createElement("style");
style.textContent = `
  @keyframes fall {
    to { transform: translate3d(${40 + Math.random() * 120}px, 110vh, 0) rotate(540deg); }
  }
`;
document.head.appendChild(style);

const messages = [
  "🐼 Sabnam, jis din tum meri zindagi ka hissa bani, har aam pal khaas lagne laga.",
  "💗 Tumhare sabr, tumhari muskaan aur har din tumhari warmth ke liye thank you.",
  "🌸 Tumhare saath teen saal, aam saalon ki poori zindagi se bhi zyada keemti hain.",
  "🧸 Raasta kitna bhi mushkil ho, mujhe har mod par sirf tumhara saath chahiye.",
  "💕 Tumhari hansi meri sabse pasandida awaaz hai, aur tumhari khushi meri sabse pyaari dua.",
  "🐼 Humne ab tak bahut kuch saath dekha hai, par meri sabse khoobsurat yaadein tumhare saath abhi baaki hain.",
  "🌹 Main tumhe har din chunta rahunga—aasaan din ho ya mushkil din.",
  "🎀 Happy 3rd Anniversary, meri jaan. Humare naam, hamari kahani aur aane wale saalon ke naam. 🐼"
];

let messageIndex = 0;
const modal = document.getElementById("messageModal");
const messageText = document.getElementById("messageText");
const messageCount = document.getElementById("messageCount");
const modalCard = document.querySelector(".modal-card");
const themes = ["", "theme-peach", "theme-rose", "theme-lavender"];

function showMessage(index) {
  const nextIndex = (index + messages.length) % messages.length;
  messageText.classList.add("changing");
  window.setTimeout(() => {
    messageIndex = nextIndex;
    messageText.textContent = messages[messageIndex];
    messageCount.textContent = `${messageIndex + 1} / ${messages.length}`;
    modalCard.classList.remove("theme-peach", "theme-rose", "theme-lavender");
    const theme = themes[messageIndex % themes.length];
    if (theme) modalCard.classList.add(theme);
    messageText.classList.remove("changing");
  }, 180);
}

document.getElementById("openMessages").addEventListener("click", () => {
  showMessage(0);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
});
document.getElementById("closeMessages").addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});
document.getElementById("prevMessage").addEventListener("click", () => showMessage(messageIndex - 1));
document.getElementById("nextMessage").addEventListener("click", () => showMessage(messageIndex + 1));
messageText.addEventListener("click", () => showMessage(messageIndex + 1));

let touchStartX = 0;
modalCard.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });
modalCard.addEventListener("touchend", (event) => {
  const distance = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(distance) > 45) {
    showMessage(messageIndex + (distance < 0 ? 1 : -1));
  }
}, { passive: true });

document.getElementById("replyForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const text = document.getElementById("replyText").value.trim();
  if (!text) return;

  const replyStatus = document.getElementById("replyStatus");
  replyStatus.textContent = "Tumhara reply mohabbat ke saath save ho gaya ♥";
  localStorage.setItem("monSabnamAnniversaryReply", text);
  event.currentTarget.reset();
});
