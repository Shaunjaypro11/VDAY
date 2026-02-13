onload = () => {
  document.body.classList.remove("container");
};

document.querySelectorAll(".valentine-card, .mini-card").forEach(card => {
  card.addEventListener("click", function () {

    this.classList.toggle("open");

    createSparkles(this);

    const textElement = this.querySelector(".love-text");

    if (textElement) {
      typeWriter(
        textElement,
         `Happy Valentine’s Day 💕\n
You make my world brighter every day 🌸\n
I’m so lucky to have you baby\n
LABLAB SO MUCH MWAMWA💕`,
        40
      );
    }

  });
});


function explodeHearts(card) {
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "💞";
    heart.classList.add("heart");
    document.body.appendChild(heart);

    const rect = card.getBoundingClientRect();
    heart.style.left = rect.left + rect.width/2 + "px";
    heart.style.top = rect.top + rect.height/2 + "px";

    const x = (Math.random() - 0.5) * 200;
    const y = (Math.random() - 0.5) * 200;

    heart.animate([
      { transform: "translate(0,0)", opacity: 1 },
      { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
    ], {
      duration: 1000,
      easing: "ease-out"
    });

    setTimeout(() => heart.remove(), 1000);
  }
}

// ✨ Sparkles generator
function createSparkles(card) {
  for (let i = 0; i < 12; i++) {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";

    const rect = card.getBoundingClientRect();
    sparkle.style.left = rect.left + Math.random() * rect.width + "px";
    sparkle.style.top = rect.top + Math.random() * rect.height + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 1200);
  }
}

function typeWriter(element, text, speed = 40) {
  element.innerHTML = "";
  element.style.whiteSpace = "pre-line"; // allows line breaks
  let i = 0;

  function typing() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }

  typing();
}

