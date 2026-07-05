// ===== Scroll progress bar =====
const scrollBar = document.getElementById('scrollBar');
function updateScrollBar(){
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  scrollBar.style.width = scrolled + '%';
}
document.addEventListener('scroll', updateScrollBar);
updateScrollBar();

// ===== Mobile nav toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ===== Terminal typing effect =====
const commandEl = document.getElementById('typedCommand');
const outputEl = document.getElementById('typedOutput');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const command = './whoami.sh';
const outputLines = [
  { key: 'role', val: 'Aspiring AI/ML & Web Developer' },
  { key: 'focus', val: 'Deep Learning · Flask · Real-world systems' },
  { key: 'status', val: 'Open to opportunities' }
];

function typeText(el, text, speed, callback){
  if(reduceMotion){ el.textContent = text; if(callback) callback(); return; }
  let i = 0;
  const timer = setInterval(() => {
    el.textContent = text.slice(0, i + 1);
    i++;
    if(i >= text.length){ clearInterval(timer); if(callback) callback(); }
  }, speed);
}

function renderOutput(){
  if(reduceMotion){
    outputEl.innerHTML = outputLines.map(l => `<div><span class="out-key">${l.key}:</span> <span class="out-val">${l.val}</span></div>`).join('');
    return;
  }
  let idx = 0;
  function nextLine(){
    if(idx >= outputLines.length) return;
    const line = outputLines[idx];
    const div = document.createElement('div');
    div.innerHTML = `<span class="out-key">${line.key}:</span> <span class="out-val"></span>`;
    outputEl.appendChild(div);
    const valEl = div.querySelector('.out-val');
    typeText(valEl, line.val, 18, () => { idx++; setTimeout(nextLine, 200); });
  }
  nextLine();
}

typeText(commandEl, command, 60, () => setTimeout(renderOutput, 300));

// ===== NN diagram connecting lines =====
function drawNNLines(){
  const diagram = document.getElementById('nnDiagram');
  const svg = document.getElementById('nnLines');
  if(!diagram || !svg) return;
  const layers = diagram.querySelectorAll('.nn-layer');
  if(layers.length < 2) return;

  const rect = diagram.getBoundingClientRect();
  svg.setAttribute('width', rect.width);
  svg.setAttribute('height', rect.height);
  svg.innerHTML = '';

  // skip on narrow screens (labels stack, lines would look odd)
  if(window.innerWidth <= 560) return;

  for(let i = 0; i < layers.length - 1; i++){
    const a = layers[i].getBoundingClientRect();
    const b = layers[i+1].getBoundingClientRect();
    const x1 = a.left - rect.left + 60;
    const y1 = a.bottom - rect.top;
    const x2 = b.left - rect.left + 60;
    const y2 = b.top - rect.top;
    const midY = (y1 + y2) / 2;
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`);
    path.setAttribute('stroke', '#232833');
    path.setAttribute('stroke-width', '1');
    path.setAttribute('fill', 'none');
    svg.appendChild(path);
  }
}
window.addEventListener('load', drawNNLines);
window.addEventListener('resize', drawNNLines);

// ===== Background ambient canvas (subtle node network) =====
(function(){
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, nodes;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  function initNodes(){
    const count = Math.min(40, Math.floor((w*h)/45000));
    nodes = Array.from({length: count}, () => ({
      x: Math.random()*w, y: Math.random()*h,
      vx: (Math.random()-0.5)*0.15, vy: (Math.random()-0.5)*0.15
    }));
  }
  function tick(){
    ctx.clearRect(0,0,w,h);
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if(n.x < 0 || n.x > w) n.vx *= -1;
      if(n.y < 0 || n.y > h) n.vy *= -1;
    });
    for(let i=0;i<nodes.length;i++){
      for(let j=i+1;j<nodes.length;j++){
        const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if(dist < 140){
          ctx.strokeStyle = `rgba(100,210,255,${0.06 * (1 - dist/140)})`;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }
    nodes.forEach(n => {
      ctx.fillStyle = 'rgba(255,180,84,0.25)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, 1.4, 0, Math.PI*2);
      ctx.fill();
    });
    if(!reduceMotion) requestAnimationFrame(tick);
  }

  resize();
  initNodes();
  if(!reduceMotion) requestAnimationFrame(tick);
  window.addEventListener('resize', () => { resize(); initNodes(); });
})();

// ===== Contact form (mailto fallback, no backend on static hosting) =====
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('cf-name').value;
  const email = document.getElementById('cf-email').value;
  const message = document.getElementById('cf-message').value;
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:vasthavgunnam64@gmail.com?subject=${subject}&body=${body}`;
  formNote.textContent = 'Opening your email client...';
});
