{
const vid=document.querySelector('.video[data-id]');
if(vid)vid.addEventListener('click',()=>{const id=vid.dataset.id;if(!/^[\w-]+$/.test(id))return;const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';f.title=vid.getAttribute('aria-label')||'영상';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;vid.replaceChildren(f);vid.style.cursor='default'},{once:true});
const links=[...document.querySelectorAll('.toc a')];
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))})},{rootMargin:'-30% 0px -60% 0px'});
links.forEach(a=>{const s=document.querySelector(a.getAttribute('href'));if(s)io.observe(s)});
const tt=document.getElementById('toTop');
if(tt){addEventListener('scroll',()=>tt.classList.toggle('show',scrollY>700),{passive:true});
tt.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}))}
}
