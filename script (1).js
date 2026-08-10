// ===== PARTICLE CANVAS =====
var canvas=document.getElementById('particles');var ctx=canvas.getContext('2d');
var particles=[];var mouse={x:null,y:null};
function resizeCanvas(){canvas.width=window.innerWidth;canvas.height=window.innerHeight}
resizeCanvas();window.addEventListener('resize',resizeCanvas);
var particleCount=window.innerWidth<768?40:90;
for(var i=0;i<particleCount;i++){
  particles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:Math.random()*2+.5})
}
function drawParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(var i=0;i<particles.length;i++){
    var p=particles[i];
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0||p.x>canvas.width)p.vx*=-1;
    if(p.y<0||p.y>canvas.height)p.vy*=-1;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle='rgba(16,185,129,0.5)';ctx.fill();
    for(var j=i+1;j<particles.length;j++){
      var p2=particles[j];var dx=p.x-p2.x;var dy=p.y-p2.y;var dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<120){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p2.x,p2.y);
      ctx.strokeStyle='rgba(16,185,129,'+(1-dist/120)*0.15+')';ctx.lineWidth=1;ctx.stroke()}
    }
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();

// ===== CURSOR GLOW =====
var cursorGlow=document.getElementById('cursorGlow');
window.addEventListener('mousemove',function(e){cursorGlow.style.left=e.clientX+'px';cursorGlow.style.top=e.clientY+'px'});

// ===== SCROLL PROGRESS + NAV =====
var sp=document.getElementById('scrollProgress');var navbar=document.getElementById('navbar');var backToTop=document.getElementById('backToTop');
window.addEventListener('scroll',function(){
  var sh=document.documentElement.scrollHeight-window.innerHeight;
  sp.style.width=(window.scrollY/sh*100)+'%';
  if(window.scrollY>30)navbar.classList.add('navbar-scrolled');else navbar.classList.remove('navbar-scrolled');
  if(window.scrollY>400)backToTop.classList.add('visible');else backToTop.classList.remove('visible');
});

// ===== MOBILE MENU =====
var navToggle=document.getElementById('navToggle');var navLinks=document.getElementById('navLinks');
navToggle.addEventListener('click',function(){navToggle.classList.toggle('active');navLinks.classList.toggle('active')});
navLinks.querySelectorAll('a').forEach(function(l){l.addEventListener('click',function(){navToggle.classList.remove('active');navLinks.classList.remove('active')})});

// ===== ACTIVE NAV ON SCROLL =====
var sections=document.querySelectorAll('section[id]');
window.addEventListener('scroll',function(){
  var y=window.pageYOffset;
  sections.forEach(function(s){
    var top=s.offsetTop-80,h=s.offsetHeight,id=s.getAttribute('id');
    var link=document.querySelector('.nav-links a[href="#'+id+'"]');
    if(link){if(y>=top&&y<top+h)link.classList.add('active');else link.classList.remove('active')}
  });
});

// ===== FAQ =====
var faqItems=document.querySelectorAll('.faq-item');
faqItems.forEach(function(item){
  item.querySelector('.faq-question').addEventListener('click',function(){
    var a=item.classList.contains('active');
    faqItems.forEach(function(o){o.classList.remove('active')});
    if(!a)item.classList.add('active');
  });
});

// ===== SCROLL REVEAL (multiple directions) =====
var revealObs=new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting){
      // stagger children if they're in a grid
      var siblings=e.target.parentElement.querySelectorAll('.fade-in,.fade-in-left,.fade-in-right,.fade-in-scale');
      var idx=Array.from(siblings).indexOf(e.target);
      setTimeout(function(){e.target.classList.add('visible')},Math.max(0,idx*100));
      revealObs.unobserve(e.target);
    }
  });
},{threshold:0.12});
document.querySelectorAll('.fade-in,.fade-in-left,.fade-in-right,.fade-in-scale').forEach(function(el){revealObs.observe(el)});

// ===== COUNTERS =====
var counterObs=new IntersectionObserver(function(entries){
  entries.forEach(function(e){if(e.isIntersecting){animateCounter(e.target);counterObs.unobserve(e.target)}});
},{threshold:0.5});
document.querySelectorAll('[data-counter]').forEach(function(c){counterObs.observe(c)});
function animateCounter(el){
  var t=parseInt(el.getAttribute('data-counter'),10),s=el.getAttribute('data-suffix')||'',d=1500,st=0,tm=null;
  function step(ts){if(!tm)tm=ts;var p=Math.min((ts-tm)/d,1);
  var cur=Math.floor(p*(t-st)+st);
  if(s===':1'){el.textContent=cur+':1'}
  else{el.textContent=cur.toLocaleString('en-IN')+s}
  if(p<1)requestAnimationFrame(step);
  else{
    if(s===':1'){el.textContent=t+':1'}
    else{el.textContent=t.toLocaleString('en-IN')+s}
  }}
  requestAnimationFrame(step);
}

// ===== TYPING ANIMATION =====
var phrases=['Best Teachers','Top Scorers','Future Achievers','IITians & Doctors'];
var typedEl=document.getElementById('typed');var phraseIdx=0;var charIdx=0;var isDeleting=false;
function typeLoop(){
  var phrase=phrases[phraseIdx];
  if(!isDeleting){
    charIdx++;typedEl.textContent=phrase.substring(0,charIdx);
    if(charIdx===phrase.length){isDeleting=true;setTimeout(typeLoop,2000);return}
    setTimeout(typeLoop,80);
  }else{
    charIdx--;typedEl.textContent=phrase.substring(0,charIdx);
    if(charIdx===0){isDeleting=false;phraseIdx=(phraseIdx+1)%phrases.length;setTimeout(typeLoop,300);return}
    setTimeout(typeLoop,40);
  }
}
typeLoop();

// ===== 3D TILT on course cards =====
document.querySelectorAll('[data-tilt]').forEach(function(card){
  card.addEventListener('mousemove',function(e){
    var rect=card.getBoundingClientRect();
    var x=e.clientX-rect.left;var y=e.clientY-rect.top;
    var cx=rect.width/2;var cy=rect.height/2;
    var rx=((y-cy)/cy)*-8;var ry=((x-cx)/cx)*8;
    card.style.transform='perspective(1000px) rotateX('+rx+'deg) rotateY('+ry+'deg) translateY(-8px)';
  });
  card.addEventListener('mouseleave',function(){card.style.transform='perspective(1000px) rotateX(0) rotateY(0) translateY(0)'});
});

// ===== FLIP CARD CLICK (mobile) =====
document.querySelectorAll('.flip-card').forEach(function(card){
  card.addEventListener('click',function(){
    if(window.innerWidth<=768){card.classList.toggle('flipped')}
  });
});

// ===== COURSE FINDER =====
var finderAnswers={};
function finderAnswer(step,answer){
  finderAnswers['q'+step]=answer;
  document.getElementById('step'+step).classList.remove('active');
  if(step<3)document.getElementById('step'+(step+1)).classList.add('active');
  else showFinderResult();
}
function showFinderResult(){
  var cls=finderAnswers.q1,goal=finderAnswers.q2;
  var course='',desc='',fee='';
  if(goal==='jee'){course='JEE Main + Advanced';desc='2-year program with IIT alumni faculty, test series, and mentorship.';fee='Starting from ₹6,000/mo'}
  else if(goal==='neet'){course='NEET Preparation';desc='Doctor-led coaching with NCERT-focused approach and regular tests.';fee='Starting from ₹6,000/mo'}
  else if(goal==='boards'&&cls==='9-10'){course='Class 9-10 Coaching';desc='CBSE/ICSE/State Board prep with regular tests and doubt sessions.';fee='Starting from ₹3,000/mo'}
  else if(goal==='boards'&&cls==='11-12'){course='Class 11-12 Science';desc='Physics, Chemistry, Maths, Biology — board + competitive prep.';fee='Starting from ₹4,500/mo'}
  else if(goal==='foundation'||cls==='6-8'){course='Class 6-8 Foundation';desc='Build strong fundamentals with concept-first teaching.';fee='Starting from ₹2,000/mo'}
  else if(cls==='11-12'){course='Class 11-12 Science';desc='Board + competitive exam prep under one roof.';fee='Starting from ₹4,500/mo'}
  else{course='Class 9-10 Coaching';desc='Board prep with tests, doubt sessions, and exam strategies.';fee='Starting from ₹3,000/mo'}
  document.getElementById('resultCourse').textContent=course;
  document.getElementById('resultDesc').textContent=desc;
  document.getElementById('resultFee').textContent=fee;
  document.getElementById('finderResult').classList.add('active');
}
function resetFinder(){
  finderAnswers={};
  document.querySelectorAll('.finder-step').forEach(function(s){s.classList.remove('active')});
  document.getElementById('finderResult').classList.remove('active');
  document.getElementById('step1').classList.add('active');
}

// ===== SCHEDULE TABS =====
function switchSchedule(name,btn){
  document.querySelectorAll('.schedule-tab').forEach(function(t){t.classList.remove('active')});
  btn.classList.add('active');
  document.querySelectorAll('.schedule-content').forEach(function(c){c.classList.remove('active')});
  document.getElementById('sched-'+name).classList.add('active');
}

// ===== TESTIMONIAL TOGGLE =====
function switchTestimonials(type,btn){
  document.querySelectorAll('.testimonial-toggle-btn').forEach(function(b){b.classList.remove('active')});
  btn.classList.add('active');
  document.getElementById('parentReviews').style.display=type==='parent'?'grid':'none';
  document.getElementById('studentReviews').style.display=type==='student'?'grid':'none';
}

// ===== FEE CALCULATOR =====
function toggleSubject(el){el.classList.toggle('selected');calculateFee()}
function calculateFee(){
  var sel=document.getElementById('calc-class');
  if(!sel.value){document.getElementById('calcAmount').textContent='₹0';return}
  var baseFee=parseInt(sel.options[sel.selectedIndex].getAttribute('data-fee'),10);
  var subjects=document.querySelectorAll('.calc-subject-chip.selected').length;
  var total=baseFee;
  if(subjects>3)total=baseFee+((subjects-3)*800);
  document.getElementById('calcAmount').textContent='₹'+total.toLocaleString('en-IN');
}

// ===== CONTACT FORM =====
var form=document.getElementById('contact-form');
form.addEventListener('submit',function(e){
  e.preventDefault();
  var name=form.querySelector('[name=name]').value.trim();
  var phone=form.querySelector('[name=phone]').value.trim();
  var course=form.querySelector('[name=course]').value;
  var message=form.querySelector('[name=message]').value.trim();
  if(!name||!phone){var a=document.createElement('div');a.className='alert alert-success';a.style.background='rgba(239,68,68,.1)';a.style.color='#F87171';a.style.borderColor='rgba(239,68,68,.2)';a.textContent='Please fill in your name and phone number.';form.prepend(a);setTimeout(function(){a.remove()},4000);return}
  var msg='Hi, I would like to register for a free trial class.\n\nName: '+name+'\nPhone: '+phone;
  if(course)msg+='\nCourse: '+course;
  if(message)msg+='\nMessage: '+message;
  var waUrl='https://wa.me/919999999999?text='+encodeURIComponent(msg);
  form.innerHTML='<div class="alert alert-success" style="font-size:1rem;padding:1.5rem;">✓ Thank you, '+name+'! Your enquiry has been received. We will contact you within 24 hours.<br><br><a href="'+waUrl+'" target="_blank" style="color:var(--emerald-l);font-weight:600;">Or send this via WhatsApp now →</a></div>';
});
