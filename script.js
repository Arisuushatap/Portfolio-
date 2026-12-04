(function(){
  var root=document.documentElement;
  try{var s=localStorage.getItem('theme');if(s)root.setAttribute('data-theme',s);}catch(e){}
  document.getElementById('theme').addEventListener('click',function(){
    var t=root.getAttribute('data-theme')==='dark'?'light':'dark';
    root.setAttribute('data-theme',t);
    try{localStorage.setItem('theme',t);}catch(e){}
  });
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.12});
    els.forEach(function(e){io.observe(e);});
  }else{els.forEach(function(e){e.classList.add('in');});}
  var bar=document.getElementById('progress'),topBtn=document.getElementById('top-btn');
  var links=[].slice.call(document.querySelectorAll('.nav-links a'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'));});
  function onScroll(){
    var h=document.documentElement.scrollHeight-window.innerHeight;
    bar.style.width=(h>0?window.scrollY/h*100:0)+'%';
    topBtn.classList.toggle('show',window.scrollY>400);
    var cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<120)cur=i;});
    links.forEach(function(a,i){a.classList.toggle('active',i===cur);});
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  topBtn.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  var cp=document.getElementById('copy');
  cp.addEventListener('click',function(){
    var m=cp.getAttribute('data-email');
    var done=function(){var o=cp.textContent;cp.textContent='Copied!';setTimeout(function(){cp.textContent=o;},1500);};
    if(navigator.clipboard)navigator.clipboard.writeText(m).then(done,done);else done();
  });
})();
