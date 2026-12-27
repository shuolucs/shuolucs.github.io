(()=>{
 const palette=document.querySelector('#palette'),root=document.documentElement;
 const colors={Purple:'#7241ae',Green:'#147642',Red:'#be3030',Blue:'#235eb0',Orange:'#b34b00'};
 function choose(name){
  root.style.setProperty('--accent',colors[name]);
  palette.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.title===name));
 }
 for(const [name,color] of Object.entries(colors)){
  const b=document.createElement('button');
  b.title=name;b.setAttribute('aria-label',name);b.style.setProperty('--dot',name==='Orange'?'#ef781c':color);
  b.onclick=()=>{choose(name);try{localStorage.setItem('accent',name)}catch{}};
  palette.append(b);
 }
 let saved;
 try{saved=localStorage.getItem('accent')}catch{}
 choose(Object.hasOwn(colors,saved)?saved:'Purple');
 const menu=document.querySelector('#menu'),nav=menu.closest('nav');
 function expand(open){
  menu.setAttribute('aria-expanded',open);
  nav.classList.toggle('expanded',open);
 }
 menu.onclick=()=>expand(!nav.classList.contains('expanded'));
 document.addEventListener('click',e=>{if(!nav.contains(e.target)||e.target.closest('a'))expand(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('expanded')){expand(false);menu.focus()}});
 const links=[...document.querySelectorAll('nav div a[href^="#"]')];
 let active;
 function update(){
  const current=links.filter(a=>document.querySelector(a.hash)?.getBoundingClientRect().top<=120).pop()||links[0];
  if(current===active)return;
  active?.removeAttribute('aria-current');active=current;active.setAttribute('aria-current','location');
  const row=current.parentElement;
  if(row.scrollWidth>row.clientWidth)row.scrollLeft=current.offsetLeft-row.offsetLeft-row.clientWidth/2+current.offsetWidth/2;
 }
 addEventListener('scroll',update,{passive:true});addEventListener('load',update);update();
})();
