// Typing effect for header
const header = document.getElementById("typing-header");
const text = "K Leela Krishna";
let index = 0;
function type() {
  if(index < text.length){
    header.innerHTML += text.charAt(index);
    index++;
    setTimeout(type, 150);
  }
}
window.onload = type;

// AI network background
const canvas = document.getElementById('ai-bg');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let nodes = [];
let nodeCount = 80;

for(let i=0; i<nodeCount; i++){
  nodes.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    vx: (Math.random()-0.5)*0.5,
    vy: (Math.random()-0.5)*0.5
  });
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(let i=0; i<nodes.length; i++){
    let n = nodes[i];
    n.x += n.vx; n.y += n.vy;
    if(n.x<0||n.x>canvas.width) n.vx*=-1;
    if(n.y<0||n.y>canvas.height) n.vy*=-1;

    ctx.fillStyle = '#00e6e6';
    ctx.beginPath();
    ctx.arc(n.x, n.y, 2, 0, Math.PI*2);
    ctx.fill();

    for(let j=i+1;j<nodes.length;j++){
      let d=Math.hypot(n.x-nodes[j].x, n.y-nodes[j].y);
      if(d<150){
        ctx.strokeStyle=`rgba(0,230,230,${1-d/150})`;
        ctx.lineWidth=1;
        ctx.beginPath();
        ctx.moveTo(n.x,n.y);
        ctx.lineTo(nodes[j].x,nodes[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animate);
}
animate();

window.addEventListener('resize', ()=>{
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Face follows cursor
const faceContainer = document.querySelector('.face-container');
document.addEventListener('mousemove', e => {
  const x = e.clientX - 40;
  const y = e.clientY - 40;
  faceContainer.style.transform = `translate(${x}px, ${y}px)`;
});
