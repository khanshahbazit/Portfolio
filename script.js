// ---------------- Preloader ----------------
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  preloader.style.opacity = 0;
  setTimeout(() => { preloader.style.display = "none"; }, 500);
});

// ---------------- AOS Init ----------------
AOS.init({ duration: 1000, once: true });

// ---------------- Typed.js Hero ----------------
new Typed("#typed", {
  strings: ["Khan Shahbaz", "Thumbnail Artist", "Creative Designer"],
  typeSpeed: 70,
  backSpeed: 50,
  loop: true
});

// ---------------- Stats Counter ----------------
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
  counter.innerText = "0";
  const updateCounter = () => {
    const target = +counter.getAttribute("data-target");
    const c = +counter.innerText;
    const increment = target / 200;
    if(c < target){
      counter.innerText = `${Math.ceil(c + increment)}`;
      setTimeout(updateCounter, 10);
    } else {
      counter.innerText = target;
    }
  };
  updateCounter();
});

// ---------------- Portfolio Modal ----------------
const cards = document.querySelectorAll(".card img");
cards.forEach(img => {
  img.addEventListener("click", () => {
    const modal = document.createElement("div");
    modal.classList.add("modal");
    modal.style.position = "fixed";
    modal.style.top = "0";
    modal.style.left = "0";
    modal.style.width = "100%";
    modal.style.height = "100%";
    modal.style.background = "rgba(0,0,0,0.9)";
    modal.style.display = "flex";
    modal.style.justifyContent = "center";
    modal.style.alignItems = "center";
    modal.style.zIndex = "9999";
    modal.innerHTML = `
      <span class="close" style="position:absolute;top:20px;right:30px;font-size:2rem;color:#fff;cursor:pointer;">&times;</span>
      <img src="${img.src}" style="max-width:90%;max-height:90%;border-radius:10px;box-shadow:0 4px 20px rgba(0,0,0,0.5);">
    `;
    document.body.appendChild(modal);
    modal.querySelector(".close").addEventListener("click", () => modal.remove());
  });
});

// ---------------- EmailJS Contact Form ----------------
(function(){
  emailjs.init("YOUR_PUBLIC_KEY"); // replace with your EmailJS public key
})();
document.getElementById("contact-form").addEventListener("submit", function(e){
  e.preventDefault();
  emailjs.sendForm("YOUR_SERVICE_ID","YOUR_TEMPLATE_ID",this)
    .then(()=>alert("Message sent successfully!"),(err)=>alert("Error: "+JSON.stringify(err)));
});

// ---------------- Particles Background ----------------
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let width, height, particlesArray;

function initCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  particlesArray = [];
  for(let i=0; i<100; i++){
    particlesArray.push({
      x: Math.random()*width,
      y: Math.random()*height,
      size: Math.random()*3+1,
      speedX: (Math.random()-0.5)*1.5,
      speedY: (Math.random()-0.5)*1.5
    });
  }
}
function animateParticles(){
  ctx.clearRect(0,0,width,height);
  particlesArray.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
    ctx.fillStyle = "rgba(33,150,243,0.7)";
    ctx.fill();
    p.x += p.speedX;
    p.y += p.speedY;
    if(p.x < 0 || p.x > width) p.speedX = -p.speedX;
    if(p.y < 0 || p.y > height) p.speedY = -p.speedY;
  });
  requestAnimationFrame(animateParticles);
}
window.addEventListener("resize", initCanvas);
initCanvas();
animateParticles();
