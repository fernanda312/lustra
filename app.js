const SB_URL='https://ebinlqzyeisityniwjwd.supabase.co';
const SB_KEY='sb_publishable_g-R4BDd6LBR1qf9T7-tVEQ_hHpawejQ';
const SITE='lustra';
const PROD=[
{id:'preto-absoluto',nome:'Preto Absoluto',cat:'Verniz',preco:699,img:'img/preto-absoluto.webp',mat:'Fórmula 21-free, sem formaldeído, tolueno nem cânfora',desc:'Preto profundo e opaco, de brilho espelhado. O clássico absoluto, em uma só camada.'},
{id:'branco-absoluto',nome:'Branco Absoluto',cat:'Verniz',preco:719,img:'img/branco-absoluto.webp',mat:'Fórmula 21-free, pincel largo de precisão',desc:'Branco puro e luminoso, sem riscos. A tela perfeita, sozinho ou sob a decoração.'},
{id:'brilho-absoluto',nome:'Brilho Absoluto',cat:'Verniz',preco:859,img:'img/brilho-absoluto.webp',mat:'Glitter fino prateado em base transparente',desc:'Uma chuva de luz prateada sobre qualquer cor — ou sozinha, para um brilho de festa.'},
{id:'abismo',nome:'Abismo',cat:'Verniz',preco:799,img:'img/abismo.webp',mat:'Fórmula 21-free, longa duração',desc:'Azul-petróleo profundo, quase negro à sombra e verde-mar ao sol.'},
{id:'aero',nome:'Aero',cat:'Verniz',preco:739,img:'img/aero.webp',mat:'Fórmula 21-free, secagem rápida',desc:'Azul-céu limpo e alegre, o tom das manhãs claras.'},
{id:'akoya',nome:'Akoya',cat:'Verniz',preco:819,img:'img/akoya.webp',mat:'Pigmento perolado, fórmula 21-free',desc:'Branco pérola com reflexo nacarado, inspirado na pérola Akoya.'},
{id:'ardor',nome:'Ardor',cat:'Verniz',preco:839,img:'img/ardor.webp',mat:'Fórmula 21-free, cobertura total',desc:'Vermelho vivo e confiante, o vermelho de quem entra e é notada.'},
{id:'audacia',nome:'Audácia',cat:'Verniz',preco:879,img:'img/audacia.webp',mat:'Fórmula 21-free, brilho gel',desc:'Bordeaux escuro e sedutor, para noites longas.'},
{id:'aura',nome:'Aura',cat:'Verniz',preco:899,img:'img/aura.webp',mat:'Cintilante, fórmula 21-free',desc:'Rosa cintilante que muda com a luz, como uma aura sobre a unha.'},
{id:'auspicioso',nome:'Auspicioso',cat:'Verniz',preco:759,img:'img/auspicioso.webp',mat:'Fórmula 21-free, acabamento cremoso',desc:'Cinza lilás sereno, o neutro elegante de todos os dias.'},
{id:'barroco',nome:'Barroco',cat:'Verniz',preco:919,img:'img/barroco.webp',mat:'Pigmento metálico dourado',desc:'Dourado antigo e opulento, com o brilho de uma joia.'},
{id:'beau',nome:'Beau',cat:'Verniz',preco:849,img:'img/beau.webp',mat:'Fórmula 21-free, longa duração',desc:'Azul-marinho intenso e polido, clássico sem esforço.'},
{id:'bijou',nome:'Bijou',cat:'Verniz',preco:939,img:'img/bijou.webp',mat:'Glitter dourado em base transparente',desc:'Partículas douradas como poeira de joia sobre a unha.'},
{id:'birdie',nome:'Birdie',cat:'Verniz',preco:779,img:'img/birdie.webp',mat:'Fórmula 21-free, acabamento cremoso',desc:'Lilás suave e delicado, a cor das primeiras flores.'},
{id:'trio-abismo',nome:'Trio Abismo',cat:'Trios',preco:1399,antes:1649,img:'img/trio-abismo.webp',mat:'Três vernizes 21-free em caixa de oferta',desc:'Abismo, um nude rosado e um cintilante champanhe — três tons que conversam entre si.'},
{id:'trio-aero',nome:'Trio Aero',cat:'Trios',preco:1429,antes:1699,img:'img/trio-aero.webp',mat:'Três vernizes 21-free em caixa de oferta',desc:'Aero, Beau e um rosa suave: o céu inteiro nas suas mãos.'},
{id:'trio-aura',nome:'Trio Aura',cat:'Trios',preco:1459,antes:1749,img:'img/trio-aura.webp',mat:'Três vernizes cintilantes em caixa de oferta',desc:'Aura e dois cintilantes dourado e prateado, para brilhar em qualquer luz.'},
{id:'trio-barroco',nome:'Trio Barroco',cat:'Trios',preco:1499,antes:1799,img:'img/trio-barroco.webp',mat:'Três vernizes 21-free em caixa de oferta',desc:'Barroco, Akoya e Audácia — ouro, pérola e bordeaux num só conjunto.'},
{id:'oleo-cuticulas',nome:'Óleo de Cutículas Prímula + Madressilva',cat:'Cuidado',preco:1149,img:'img/oleo-lustra.webp',mat:'20 botânicos: prímula, madressilva, jojoba, argan, marula e baobá',desc:'Óleo de grau facial, premiado, com 20 ingredientes naturais que restauram unhas secas e quebradiças e nutrem as cutículas por muito tempo.'},
{id:'creme-maos',nome:'Creme de Mãos Argan + Rosa',cat:'Cuidado',preco:1299,img:'img/creme-maos.webp',mat:'Óleo de argan biológico, aloé vera, manteiga de karité e cacau',desc:'Equilíbrio perfeito de hidratação e nutrição, de absorção rápida, com um toque delicado de rosa e madressilva.'},
{id:'zodiaco',nome:'Decoração Zodíaco',cat:'Decoração',preco:599,img:'img/zodiaco-lustra.webp',mat:'Apliques autocolantes de longa duração',desc:'Os doze signos em apliques delicados para aplicar sobre o verniz, sem precisar de mão firme de profissional.'}];
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' MT';
const $=s=>document.querySelector(s);
async function api(p,m,b,t,prefer){let r=await fetch(SB_URL+p,{method:m,headers:{apikey:SB_KEY,Authorization:'Bearer '+(t||SB_KEY),'Content-Type':'application/json',Prefer:prefer||'return=minimal'},body:b?JSON.stringify(b):undefined});let x=await r.text();let j=null;try{j=x?JSON.parse(x):null}catch(e){}if(!r.ok)throw new Error((j&&(j.message||j.msg||j.error_description||j.hint))||x||r.status);return j;}
const logado=()=>!!localStorage.lustra_token;
function pedirLogin(next){location.href='conta.html?next='+encodeURIComponent(next||'index.html');}
function cart(){try{return JSON.parse(localStorage.lustra_cart||'[]')}catch(e){return[]}}
function saveCart(c){localStorage.lustra_cart=JSON.stringify(c);paintCart();}
function paintCart(){let n=cart().reduce((a,i)=>a+i.q,0);document.querySelectorAll('.cartn').forEach(e=>{e.textContent=n>0?' ('+n+')':'';});}
function toast(t){let e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);requestAnimationFrame(()=>e.classList.add('show'));setTimeout(()=>{e.classList.remove('show');setTimeout(()=>e.remove(),500)},2800);}
function addCart(id,q){let c=cart();let f=c.find(i=>i.id===id);if(f)f.q+=q;else c.push({id,q});saveCart(c);toast('Adicionado à sua encomenda.');document.querySelectorAll('.cartn').forEach(e=>{e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');});}
function openMenu(){document.querySelector('.menu').classList.add('open');document.documentElement.classList.add('lock');}
function closeMenu(){document.querySelector('.menu').classList.remove('open');document.documentElement.classList.remove('lock');}
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
function chrome(){
document.body.insertAdjacentHTML('afterbegin',
'<div class="progress" aria-hidden="true"></div>'+
'<div class="bar">Entrega oferecida em encomendas a partir de 2.500 MT</div>'+
'<header><div class="hrow"><button class="burger" aria-label="Menu" onclick="openMenu()"><div><span></span><span></span><span></span></div></button>'+
'<a class="logo" href="index.html">LUSTRA</a>'+
'<div class="hbtns"><a class="btn ghost small" href="conta.html">'+(logado()?'A minha conta':'Entrar / Criar conta')+'</a><a class="btn small" href="encomenda.html">Encomenda<span class="cartn"></span></a></div></div>'+
'<nav class="desk"><a href="index.html#vernizes">Vernizes</a><a href="index.html#trios">Trios</a><a href="index.html#cuidado">Cuidado</a><a href="index.html#spa">Spa</a><a href="chat.html">Falar connosco</a></nav></header>'+
'<div class="menu" role="dialog" aria-label="Menu"><div class="menu-veil" onclick="closeMenu()"></div><div class="menu-panel">'+
'<button class="close" aria-label="Fechar" onclick="closeMenu()">×</button>'+
'<p class="menu-eyebrow">LUSTRA</p>'+
[['01','Vernizes','index.html#vernizes'],['02','Trios','index.html#trios'],['03','Cuidado','index.html#cuidado'],['04','Spa','index.html#spa']]
.map((m,i)=>'<a class="big" style="transition-delay:'+(0.07*i+0.18)+'s" href="'+m[2]+'" onclick="closeMenu()"><small>'+m[0]+'</small>'+m[1]+'</a>').join('')+
'<div class="mfoot"><a class="btn" href="conta.html">'+(logado()?'A minha conta':'Entrar / Criar conta')+'</a><a class="btn ghost" href="encomenda.html">Encomenda<span class="cartn"></span></a><a class="btn ghost" href="chat.html">Falar connosco</a></div></div></div>');
addEventListener('scroll',()=>{let h=document.documentElement,p=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);document.querySelector('.progress').style.transform='scaleX('+p+')';document.querySelector('header').classList.toggle('scrolled',h.scrollTop>10);},{passive:true});
document.body.insertAdjacentHTML('beforeend',
'<footer><div class="fgrid"><div><a class="logo" href="index.html">LUSTRA</a><p style="margin-top:14px;line-height:1.8;font-size:14px">Verniz de longa duração, sem químicos agressivos, e cuidado de spa para as suas mãos.</p></div>'+
'<div><h5>Comprar</h5><a href="index.html#vernizes">Vernizes</a><a href="index.html#trios">Trios</a><a href="index.html#cuidado">Cuidado</a><a href="index.html#spa">Spa</a></div>'+
'<div><h5>A sua conta</h5><a href="conta.html">Entrar / Criar conta</a><a href="encomenda.html">Encomenda</a><a href="chat.html">Falar connosco</a></div>'+
'<div><h5>Ajuda</h5><a href="privacidade.html">Privacidade</a><a href="termos.html">Termos e condições</a><a href="chat.html">Entregas e devoluções</a></div></div>'+
'<div class="fbot"><span>© 2026 LUSTRA — Vernizes e cuidado das unhas</span><span>Pagamento discreto por M-Pesa e e-Mola</span></div></footer>');
paintCart();
let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.05,rootMargin:'90px'});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
enhance();
}
function card(p,i){return '<article class="card reveal" tabindex="0" role="link" aria-label="'+p.nome+'" style="transition-delay:'+(i%4*0.08)+'s" onclick="document.body.classList.add(\'leaving\');setTimeout(()=>location.href=\'produto.html?id='+p.id+'\',200)"><div class="ph"><img loading="lazy" decoding="async" src="'+p.img+'" alt="'+p.nome+'">'+(p.antes?'<span class="sale">Promoção</span>':'')+'</div><div class="cat">'+p.cat+'</div><h3>'+p.nome+'</h3><div class="pr">'+fmt(p.preco)+(p.antes?' <s>'+fmt(p.antes)+'</s>':'')+'</div></article>';}

function enhance(){
 document.documentElement.classList.add('imgfade');
 const bindImg=im=>{if(im.dataset.b)return;im.dataset.b=1;const done=()=>im.classList.add('ld');if(im.complete&&im.naturalWidth)done();else{im.addEventListener('load',done);im.addEventListener('error',done);}};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.05,rootMargin:'90px'});
 const scan=()=>{document.querySelectorAll('img').forEach(bindImg);document.querySelectorAll('.reveal:not(.in),.parallax:not(.in)').forEach(e=>io.observe(e));};
 scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
 // parallax suave (lerp) nas faixas + hero
 const px=[...document.querySelectorAll('.parallax img')];let cur=px.map(()=>0),tgt=px.map(()=>0),heroCur=0;
 (function loop(){
   px.forEach((img,i)=>{let r=img.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)tgt[i]=((r.top+r.height/2-innerHeight/2)/innerHeight)*-38;cur[i]+=(tgt[i]-cur[i])*.07;img.style.transform='translateY('+cur[i].toFixed(1)+'px) scale(1.13)';});
   let ph=document.querySelector('.hero .ph');if(ph&&scrollY<innerHeight){heroCur+=((scrollY*.16)-heroCur)*.07;ph.style.transform='translateY('+heroCur.toFixed(1)+'px)';}
   requestAnimationFrame(loop);})();
 // transição de página + âncoras suaves
 document.addEventListener('click',e=>{
   let a=e.target.closest('a[href]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;
   let h=a.getAttribute('href');
   if(h.startsWith('#')){let t=document.querySelector(h);if(t){e.preventDefault();closeMenu();t.scrollIntoView({behavior:'smooth'});history.replaceState(null,'',h);}return;}
   if(/^(https?:|mailto:|tel:)/.test(h))return;
   let dest=new URL(h,location.href);
   if(dest.pathname===location.pathname&&dest.hash){let t=document.querySelector(dest.hash);if(t){e.preventDefault();closeMenu();t.scrollIntoView({behavior:'smooth'});return;}}
   e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=h,240);});
 // cartões por teclado + pressão nos botões
 document.addEventListener('keydown',e=>{let c=e.target.closest&&e.target.closest('.card');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();c.click();}});
 document.addEventListener('pointerdown',e=>{let b=e.target.closest('.btn,.sizes button');if(b)b.classList.add('pressed');});
 document.addEventListener('pointerup',()=>document.querySelectorAll('.pressed').forEach(b=>b.classList.remove('pressed')));
}
async function saveOrder(items,name,phone,email,total,pay,address){let n='LUS-'+new Date().getFullYear()+String(new Date().getMonth()+1).padStart(2,'0')+String(new Date().getDate()).padStart(2,'0')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
await api('/rest/v1/site_orders','POST',{site:SITE,order_number:n,customer_name:name,phone:phone,email:email||'',address:address||'',payment_method:pay,items:items,subtotal:total,total:total,status:'pendente',notes:''});
try{await api('/rest/v1/site_payments','POST',{site:SITE,order_number:n,provider:pay,phone:phone,amount:total,status:'pendente'});
await api('/rest/v1/rpc/upsert_site_customer','POST',{p_site:SITE,p_name:name,p_email:email||'',p_phone:phone,p_address:address||''});}catch(e){}
return n;}
