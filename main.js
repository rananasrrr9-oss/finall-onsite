// Scroll to Section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

// Particles
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particlesArray;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
});

class Particle {
  constructor(){
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = Math.random() * 2 -1;
    this.speedY = Math.random() * 2 -1;
  }
  update(){
    this.x += this.speedX;
    this.y += this.speedY;
    if(this.x>canvas.width||this.x<0) this.speedX*=-1;
    if(this.y>canvas.height||this.y<0) this.speedY*=-1;
  }
  draw(){
    ctx.fillStyle='rgba(255,255,255,0.7)';
    ctx.beginPath();
    ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
    ctx.fill();
  }
}

function initParticles(){
  particlesArray = [];
  for(let i=0;i<150;i++){
    particlesArray.push(new Particle());
  }
}

function animateParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particlesArray.forEach(p=>{p.update(); p.draw();});
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// Parallax Text
window.addEventListener('scroll', ()=>{
  const parallax = document.querySelector('.parallax-text');
  parallax.style.transform = `translateX(${window.scrollY*0.5}px)`;
});
// Scroll function (already defined for Home)
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

// About Section Particles
const aboutCanvas = document.getElementById('about-particles');
const aboutCtx = aboutCanvas.getContext('2d');
let aboutParticlesArray;

aboutCanvas.width = window.innerWidth;
aboutCanvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  aboutCanvas.width = window.innerWidth;
  aboutCanvas.height = window.innerHeight;
  initAboutParticles();
});

class AboutParticle {
  constructor(){
    this.x = Math.random() * aboutCanvas.width;
    this.y = Math.random() * aboutCanvas.height;
    this.size = Math.random() * 2 + 1;
    this.speedX = Math.random() * 1.5 - 0.75;
    this.speedY = Math.random() * 1.5 - 0.75;
  }
  update(){
    this.x += this.speedX;
    this.y += this.speedY;
    if(this.x>aboutCanvas.width||this.x<0) this.speedX*=-1;
    if(this.y>aboutCanvas.height||this.y<0) this.speedY*=-1;
  }
  draw(){
    aboutCtx.fillStyle='rgba(255,215,0,0.6)'; // soft gold particles
    aboutCtx.beginPath();
    aboutCtx.arc(this.x,this.y,this.size,0,Math.PI*2);
    aboutCtx.fill();
  }
}

function initAboutParticles(){
  aboutParticlesArray = [];
  for(let i=0;i<120;i++){
    aboutParticlesArray.push(new AboutParticle());
  }
}

function animateAboutParticles(){
  aboutCtx.clearRect(0,0,aboutCanvas.width,aboutCanvas.height);
  aboutParticlesArray.forEach(p=>{p.update(); p.draw();});
  requestAnimationFrame(animateAboutParticles);
}

initAboutParticles();
animateAboutParticles();
const projectCards = document.querySelectorAll('.project-card');

window.addEventListener('scroll', () => {
  projectCards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if(top < windowHeight - 100){
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }
  });
});
const contactCanvas = document.getElementById('contact-particles');
const contactCtx = contactCanvas.getContext('2d');
let contactParticlesArray;

contactCanvas.width = window.innerWidth;
contactCanvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  contactCanvas.width = window.innerWidth;
  contactCanvas.height = window.innerHeight;
  initContactParticles();
});

class ContactParticle {
  constructor(){
    this.x = Math.random() * contactCanvas.width;
    this.y = Math.random() * contactCanvas.height;
    this.size = Math.random() * 2 + 1;
    this.speedX = Math.random() * 1.5 - 0.75;
    this.speedY = Math.random() * 1.5 - 0.75;
  }
  update(){
    this.x += this.speedX;
    this.y += this.speedY;
    if(this.x>contactCanvas.width||this.x<0) this.speedX*=-1;
    if(this.y>contactCanvas.height||this.y<0) this.speedY*=-1;
  }
  draw(){
    contactCtx.fillStyle='rgba(255,255,255,0.3)';
    contactCtx.beginPath();
    contactCtx.arc(this.x,this.y,this.size,0,Math.PI*2);
    contactCtx.fill();
  }
}

function initContactParticles(){
  contactParticlesArray = [];
  for(let i=0;i<120;i++){
    contactParticlesArray.push(new ContactParticle());
  }
}

function animateContactParticles(){
  contactCtx.clearRect(0,0,contactCanvas.width,contactCanvas.height);
  contactParticlesArray.forEach(p=>{p.update(); p.draw();});
  requestAnimationFrame(animateContactParticles);
}

initContactParticles();
animateContactParticles();
const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');

  if(document.body.classList.contains('light-mode')){
    themeToggle.textContent = '🌙 Dark Mode';
  } else {
    themeToggle.textContent = '☀️ Light Mode';
  }
});