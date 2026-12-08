/* ===== Dr. Megha Nataraj portfolio – vanilla JS ===== */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
/* Theme (saved preference, falls back to system) */
var root=document.documentElement,sv=null;try{sv=localStorage.getItem('theme')}catch(e){}
root.dataset.theme=sv||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
$('#theme').onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}};
/* Loader */
addEventListener('load',function(){setTimeout(function(){$('#load').classList.add('hide')},350)});
/* Typing animation – edit phrases here */
var ph=['Physiotherapy Researcher','Cardiopulmonary Rehabilitation','Diabetes & Exercise Science','Educator & Journal Editor'],pi=0,ci=0,del=false,t=$('#typed');
(function tick(){var w=ph[pi];t.textContent=w.slice(0,ci);if(!del&&ci===w.length){del=true;return setTimeout(tick,1500)}if(del&&ci===0){del=false;pi=(pi+1)%ph.length}ci+=del?-1:1;setTimeout(tick,del?40:80)})();
/* Scroll: progress, back-to-top, active menu */
var links=$$('nav a'),secs=links.map(function(a){return $(a.getAttribute('href'))});
addEventListener('scroll',function(){var h=document.documentElement,y=h.scrollTop;$('#prog').style.width=(y/(h.scrollHeight-h.clientHeight)*100)+'%';$('#top-btn').classList.toggle('show',y>500);
var cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<120)cur=i});links.forEach(function(a,i){a.classList.toggle('on',i===cur)})},{passive:true});
$('#top-btn').onclick=function(){scrollTo({top:0,behavior:'smooth'})};
/* Reveal animation + counters */
function count(el){var n=+el.dataset.count,s=0,st=Math.max(1,Math.ceil(n/40));var iv=setInterval(function(){s=Math.min(n,s+st);el.textContent=s+(el.parentNode.textContent.indexOf('Citations')>-1?'':'');if(s>=n)clearInterval(iv)},35)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');$$('b[data-count]',e.target);var b=e.target.querySelector&&e.target.querySelector('b[data-count]');if(b&&+b.dataset.count>0)count(b);io.unobserve(e.target)}})},{threshold:.12});
$$('.reveal').forEach(function(el){io.observe(el)});
/* Ripple on buttons */
$$('.btn').forEach(function(b){b.addEventListener('click',function(e){var r=document.createElement('span'),k=b.getBoundingClientRect(),s=Math.max(k.width,k.height);r.className='ripple';r.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-k.left-s/2)+'px;top:'+(e.clientY-k.top-s/2)+'px';b.appendChild(r);setTimeout(function(){r.remove()},600)})});
/* Lightbox */
var lb=document.createElement('div');lb.id='lb';lb.innerHTML='<img alt="">';document.body.appendChild(lb);
$$('.g').forEach(function(i){i.onclick=function(){$('img',lb).src=i.src;lb.classList.add('on')}});lb.onclick=function(){lb.classList.remove('on')};
/* Contact form -> opens visitor's email app (no backend needed on GitHub Pages) */
$('#cf').onsubmit=function(e){e.preventDefault();var f=e.target;location.href='mailto:drmeghanataraj@gmail.com?subject='+encodeURIComponent('Website enquiry from '+f.n.value)+'&body='+encodeURIComponent(f.m.value+'\n\n'+f.e.value)};
$('#yr').textContent=new Date().getFullYear();
})();
