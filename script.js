// LOADER
window.addEventListener('load',()=>setTimeout(()=>document.querySelector('.loader').classList.add('hidden'),800));

// CUSTOM CURSOR
const dot=document.querySelector('.cursor-dot'),ring=document.querySelector('.cursor-ring');
if(dot&&ring){
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
  (function loop(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;dot.style.left=mx+'px';dot.style.top=my+'px';ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop)})();
  document.querySelectorAll('a,button,.pill,.interest-chip,.stat-card,.c-card,.skill-card').forEach(el=>{
    el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
    el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
  });
}

// CARD SPOTLIGHT EFFECT
document.querySelectorAll('.skill-card,.tl-card,.edu-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    card.style.setProperty('--mouse-x',(e.clientX-r.left)+'px');
    card.style.setProperty('--mouse-y',(e.clientY-r.top)+'px');
  });
});

// NAV
const nav=document.querySelector('.nav');
window.addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>60));
const toggle=document.querySelector('.nav-toggle'),navLinks=document.querySelector('.nav-links');
if(toggle){toggle.addEventListener('click',()=>navLinks.classList.toggle('open'));navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')))}

// ACTIVE NAV
const sections=document.querySelectorAll('section[id]');
window.addEventListener('scroll',()=>{
  const sy=scrollY+200;
  sections.forEach(s=>{const l=document.querySelector(`.nav-links a[href="#${s.id}"]`);if(l)l.classList.toggle('active',sy>=s.offsetTop&&sy<s.offsetTop+s.offsetHeight)});
});

// REVEAL
const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// TYPEWRITER
const tw=document.getElementById('typewriter');
if(tw){
  const words=['Scalable Systems','Real-Time Architecture','Backend Engineering','Distributed Systems','API Design'];
  let wi=0,ci=0,del=false;
  (function type(){
    tw.textContent=words[wi].substring(0,ci);
    if(!del){ci++;if(ci>words[wi].length){del=true;setTimeout(type,2000);return}}
    else{ci--;if(ci===0){del=false;wi=(wi+1)%words.length}}
    setTimeout(type,del?35:90);
  })();
}

// COUNTERS
const cObs=new IntersectionObserver(entries=>{entries.forEach(e=>{
  if(e.isIntersecting){
    const t=+e.target.dataset.count,s=e.target.dataset.suffix||'';
    let c=0;const step=Math.max(1,Math.floor(t/35));
    const iv=setInterval(()=>{c+=step;if(c>=t){c=t;clearInterval(iv)}e.target.textContent=c+s},30);
    cObs.unobserve(e.target);
  }
})},{threshold:.5});
document.querySelectorAll('.stat-number').forEach(c=>cObs.observe(c));

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{e.preventDefault();const t=document.querySelector(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth'})});
});

// MAGNETIC BUTTONS
document.querySelectorAll('.btn').forEach(btn=>{
  btn.addEventListener('mousemove',e=>{
    const r=btn.getBoundingClientRect();
    const x=(e.clientX-r.left-r.width/2)*0.15;
    const y=(e.clientY-r.top-r.height/2)*0.15;
    btn.style.transform=`translate(${x}px,${y}px)`;
  });
  btn.addEventListener('mouseleave',()=>{btn.style.transform=''});
});

// PARALLAX BLOBS
window.addEventListener('scroll',()=>{
  const s=scrollY;
  document.querySelectorAll('.mesh-blob').forEach((b,i)=>{
    b.style.transform=`translate(${Math.sin(s*.001+i)*30}px,${s*(.03+i*.01)}px) scale(${1+Math.sin(s*.002)*.05})`;
  });
});

// CONTACT FORM (Web3Forms)
const contactForm=document.getElementById('contact-form');
if(contactForm){
  contactForm.addEventListener('submit',async e=>{
    e.preventDefault();
    const btn=document.getElementById('contact-submit-btn');
    const status=document.getElementById('form-status');
    const origText=btn.querySelector('span').textContent;

    // Loading state
    btn.disabled=true;
    btn.querySelector('span').textContent='Sending...';

    try{
      const res=await fetch('https://api.web3forms.com/submit',{
        method:'POST',
        headers:{'Content-Type':'application/json','Accept':'application/json'},
        body:JSON.stringify(Object.fromEntries(new FormData(contactForm)))
      });
      const data=await res.json();

      status.style.display='block';
      if(data.success){
        status.textContent='✅ Message sent! I\'ll get back to you soon.';
        status.style.color='#06d6a0';
        contactForm.reset();
      }else{
        status.textContent='❌ Something went wrong. Please try again.';
        status.style.color='#f472b6';
      }
    }catch{
      status.style.display='block';
      status.textContent='❌ Network error. Please try again later.';
      status.style.color='#f472b6';
    }

    btn.disabled=false;
    btn.querySelector('span').textContent=origText;
    setTimeout(()=>{status.style.display='none'},5000);
  });
}
