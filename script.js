
/* nav scroll */
window.addEventListener('scroll',()=>{
  document.getElementById('nav').classList.toggle('scrolled',window.scrollY>40);
});

/* burger */
document.getElementById('burger').addEventListener('click',()=>{
  document.getElementById('navLinks').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a=>{
  a.addEventListener('click',()=>document.getElementById('navLinks').classList.remove('open'));
});

/* scroll reveal */
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}
  });
},{threshold:0.08,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.reveal').forEach((el,i)=>{
  /* stagger siblings in grids */
  const parent=el.parentElement;
  if(parent.classList.contains('skills-grid')||parent.classList.contains('proj-list')||parent.classList.contains('about-stats')){
    const siblings=[...parent.querySelectorAll('.reveal')];
    el.style.transitionDelay=`${siblings.indexOf(el)*0.07}s`;
  }
  io.observe(el);
});

/* form */
function handleSubmit(e){
  e.preventDefault();
  const btn=document.getElementById('submitBtn');
  const note=document.getElementById('formNote');
  btn.textContent='Envoi…';btn.disabled=true;
  setTimeout(()=>{
    btn.textContent='✓ Envoyé !';btn.style.background='var(--sage)';
    note.textContent='Merci ! Je vous réponds rapidement.';
    e.target.reset();
    setTimeout(()=>{
      btn.textContent='Envoyer';btn.style.background='';btn.disabled=false;note.textContent='';
    },4000);
  },1100);
}

