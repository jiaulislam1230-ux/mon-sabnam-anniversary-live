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
  "Sabnam, from the day you became part of my life, every ordinary moment started feeling extraordinary.",
  "Thank you for your patience, your smile, and the warmth you bring to every single day.",
  "Three years with you are more precious than a lifetime of ordinary days.",
  "No matter how difficult the road gets, I want every turn of it with you.",
  "Your laughter is my favorite sound, and your happiness has become one of my greatest wishes.",
  "We have shared so much already, yet I feel my favorite memories with you are still waiting to happen.",
  "I promise to keep choosing you—on the easy days, the hard days, and every day between.",
  "Happy 3rd Anniversary, my love. Here is to us, our story, and all the years still to come."
];

let messageIndex = 0;
const modal = document.getElementById("messageModal");
const messageText = document.getElementById("messageText");
const messageCount = document.getElementById("messageCount");

function showMessage(index) {
  messageIndex = (index + messages.length) % messages.length;
  messageText.textContent = messages[messageIndex];
  messageCount.textContent = `${messageIndex + 1} / ${messages.length}`;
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

document.getElementById("replyForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const text = document.getElementById("replyText").value.trim();
  if (!text) return;

  const replyStatus = document.getElementById("replyStatus");
  replyStatus.textContent = "Your reply has been saved with love ♥";
  localStorage.setItem("monSabnamAnniversaryReply", text);
  event.currentTarget.reset();
});
