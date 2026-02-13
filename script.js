const canvas = document.getElementById("fireworks");

if (canvas) {
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
}


function openCard() {
  const music = document.getElementById("bgMusic");
  music.play();

  document.getElementById("openText").style.display = "none";
  document.getElementById("card").style.display = "block";
}


function sayYes(e) {
  e.stopPropagation();

  document.getElementById("successMsg").style.display = "block";
  document.getElementById("loveLetter").style.display = "block";

  createHearts();

  // Show loading effect
  showLoading();

  // After 3 seconds → go to flower.html
  setTimeout(() => {
    window.location.href = "flower.html";
  }, 3000);
}



function moveNo() {
  const btn = document.getElementById("noBtn");

  const maxX = window.innerWidth - btn.offsetWidth;
  const maxY = window.innerHeight - btn.offsetHeight;

  btn.style.position = "absolute";
  btn.style.left = Math.random() * maxX + "px";
  btn.style.top = Math.random() * maxY + "px";
}


/* 💕 Hearts */
function createHearts() {
  for(let i=0;i<20;i++){
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML="💖";
    heart.style.left="50%";
    heart.style.top="50%";
    heart.style.setProperty('--x',(Math.random()-0.5)*400+"px");
    heart.style.setProperty('--y',(Math.random()-0.5)*400+"px");
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),1000);
  }
}

/* ✨ Glitter */
setInterval(()=>{
  const g=document.createElement("div");
  g.classList.add("glitter");
  g.style.left=Math.random()*100+"vw";
  document.body.appendChild(g);
  setTimeout(()=>g.remove(),2000);
},400);

/* 🎆 Fireworks */
function createFirework(x,y){
  for(let i=0;i<50;i++){
    ctx.beginPath();
    ctx.arc(x,y,2,0,Math.PI*2);
    ctx.fillStyle=`hsl(${Math.random()*360},100%,60%)`;
    ctx.fill();
  }
}

function showLoading() {
  const loading = document.createElement("div");
  loading.id = "romanticLoader";
  loading.innerHTML = `
    <div class="loader-content">
      💖 Loading Our Love... 💖
    </div>
  `;
  document.body.appendChild(loading);
}


window.addEventListener("load", () => {
  const music = document.getElementById("bgMusic");

  // Try to unmute after small delay
  setTimeout(() => {
    music.muted = false;
    music.play().catch(() => {
      console.log("Autoplay blocked by browser");
    });
  }, 500);
});
