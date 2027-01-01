const $=id=>document.getElementById(id),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl=v=>Math.min(1,Math.max(0,v)),ids=Object.keys(P),touch=matchMedia('(hover: none)').matches;
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
// ---------- the shop ---------- positions are in the 480 x 270 art grid: centre x, bottom y, width, height
const scene=$('scene'),pop=$('pop');
function place(el,x,base,w,h){Object.assign(el.style,{left:(x-w/2)/4.8+'%',top:(base-h)/2.7+'%',width:w/4.8+'%',height:h/2.7+'%'})}
function obj(src,x,base,w,h,label,fn){const e=document.createElement(fn?'button':'div');e.className='obj';place(e,x,base,w,h);e.innerHTML=`<img src="img/shop/${src}.webp" alt="">`;if(fn){e.type='button';e.setAttribute('aria-label',label);e.onclick=fn}scene.append(e);return e}
function tag(x,y,title,sub){const t=document.createElement('span');t.className='tag';t.style.left=x/4.8+'%';t.style.top=y/2.7+'%';t.innerHTML=`<b>${title}</b>${sub?`<em>${sub}</em>`:''}`;scene.append(t);return t}
const go=h=>()=>{location.hash=h};
function dialog(html){pop.className='';pop.innerHTML=html+'<div class="row"><button class="alt" type="button">Back to the shop</button></div>';pop.querySelector('.alt').onclick=()=>pop.close();pop.showModal()}
// press: [when, outlet, headline, link]
const PRESS=[["May 2025", "The Columbia Chronicle", "Students create educational hair app to bridge gap in beauty industry", "https://columbiachronicle.com/topstory/students-create-educational-hair-app-to-bridge-gap-in-beauty-industry/"], ["2025", "Columbia College Chicago", "Smart Strands: Columbia Students Launch ‘Braid’ App for Textured Hair Education", "https://www.colum.edu/news-and-events/announcements/2025/smart-strands-columbia-students-launch-braid-app-for-textured-hair-education"], ["2024", "The Columbia Chronicle", "Columbia students launch print publication, family-friendly activities within the ‘NASCAR Tracks’ app for this year’s Chicago street race", "https://columbiachronicle.com/metro/columbia-students-launch-print-publication-family-friendly-activities-within-the-nascar-tracks-app-for-this-years-chicago-street-race/"], ["June 2024", "Columbia College Chicago", "Columbia Students Partner With NASCAR to Create Race-Themed Games", "https://www.colum.edu/news-and-events/announcements/2024/columbia-students-partner-with-nascar-chicago-to-create-race-themed-games"]];
// achievements: a little garden trophy wall
const AWARDS=[['2025','UXDA New Talent Nominee','for Braid'],['2025','UXDA New Talent Nominee','for Vitality'],['2024','NBCU Academy Grant','Recipient'],['2025','BA in Interaction Design','Columbia College Chicago'],['','Dean’s Scholarship',''],['','Faculty Recognition Award','']];
function openAwards(){const leaf=(x,y,r)=>`<path d="M0 0C6-9 18-9 24 0C18 9 6 9 0 0Z" transform="translate(${x} ${y}) rotate(${r})" fill="${(x+y)%2?'#5c8a48':'#7faa5c'}" stroke="#35552c"/>`,
 bloom=(x,y,c)=>`<g class="bloom" transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse cy="-7" rx="4.6" ry="7" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="3.6" fill="#f2b23f"/></g>`,
 side=()=>`<svg class="vn" viewBox="0 0 60 760" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M30 0C55 60 8 110 30 175S50 300 28 420S8 560 32 640S40 720 30 760" fill="none" stroke="#4f7a3a" stroke-width="3.5"/>${[[38,30,-20],[30,80,160],[22,120,200],[32,175,10],[40,225,-30],[36,285,150],[30,345,20],[30,395,190],[22,455,-20],[20,520,185],[24,580,10],[34,650,150],[36,710,-30]].map(a=>leaf(...a)).join('')}${bloom(20,52,'#ffc0d2')}${bloom(42,150,'#fff4ec')}${bloom(24,255,'#f590b4')}${bloom(40,370,'#ffc0d2')}${bloom(18,490,'#fff4ec')}${bloom(30,615,'#f590b4')}${bloom(38,735,'#ffc0d2')}</svg>`;
 pop.className='awards';
 pop.innerHTML=`<span class="v l">${side()}</span><span class="v r">${side()}</span><div class="inside"><svg class="trophy" viewBox="0 0 64 64" aria-hidden="true"><path d="M18 8h28v14c0 10-6 17-14 17s-14-7-14-17Z" fill="#f2c04a" stroke="#8a5a1a" stroke-width="2.5"/><path d="M18 13H9c0 10 4 14 11 14M46 13h9c0 10-4 14-11 14M32 39v10M22 56h20l-3-7H25Z" fill="none" stroke="#8a5a1a" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 14l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8Z" fill="#fff6d0"/></svg>
 <h2>Achievements</h2><p class="sub">Things I’ve grown that got noticed</p>${honors()}<div class="row"><button class="alt" type="button">Back to the shop</button></div></div>`;
 wireTabs(pop);pop.querySelector('.alt').onclick=()=>pop.close();pop.showModal();pop.scrollTop=0}
const card=$('card');
function overview(id){const p=P[id]||Q[id];return `${p.hero?`<div class="thumb${p.hero[2]?' dk':''}"><img src="${p.hero[0]}" alt=""></div>`:''}<h3>${p.n}</h3><p><b>${p.facts[0]}</b> · ${p.facts[P[id]?2:1]}</p><p>${P[id]?W[id][0]:p.line}</p>`}
function showCard(id,el){card.style.setProperty('--accent',P[id]?P[id].a:'#8a4527');card.innerHTML=overview(id)+`<em>Click the plant to ${P[id]?'open the case study':'see more'}</em>`;card.hidden=false;
 const r=el.getBoundingClientRect(),w=card.offsetWidth,h=card.offsetHeight;let x=r.right+10;if(x+w>innerWidth-8)x=r.left-w-10;card.style.left=Math.max(8,x)+'px';card.style.top=Math.max(64,Math.min(innerHeight-h-8,r.top+r.height/2-h/2))+'px'}
const hideCard=()=>{card.hidden=true};addEventListener('scroll',hideCard,true);
function plant(id,src,x,base,w,h){const p=P[id]||Q[id];
 const el=obj(src,x,base,w,h,`${p.n}: ${P[id]?W[id][0]:p.line}`,()=>{if(touch){dialog(overview(id)+`<div class="row"><a class="go" href="#${id}">${P[id]?'View case study':'See more'}</a></div>`);pop.querySelector('a').onclick=()=>pop.close()}else location.hash=id});
 if(!touch){el.onpointerenter=el.onfocus=()=>showCard(id,el);el.onpointerleave=el.onblur=hideCard}}
const spots={braid:[44,98],'money-byrd':[124,98],nascar:[204,98],vitality:[84,164],'campus-nav':[164,164]};
ids.forEach(id=>{const[x,y]=spots[id];plant(id,id,x,y,71,64);tag(x,y-1,P[id].n)});
[['areys',44,'Arey’s Creations'],['royal-horizon',124,'Royal Horizon'],['challenges',204,'Design exploration']].forEach(([id,x,label],i)=>{plant(id,'side-'+(i+1),x,220,30,36);tag(x,221,label).classList.add('mini')});
// ---------- the laptop ----------
const laptop=()=>`<div class="laptop"><div class="flip"><div class="lid"></div><div class="screen"><div class="display"><div class="paper"><img src="img/resume.png" alt="Areanna Whittington’s résumé"></div><div class="dock"><button class="go dl" type="button">Download résumé</button><span class="note" aria-live="polite"></span></div></div></div></div><div class="keys"></div></div>`;
let pdf,dl;
async function wireLaptop(root){const b=root.querySelector('.dl'),note=root.querySelector('.note');
 pdf=pdf||fetch('resume.pdf').then(r=>{if(!r.ok)throw 0;return r.blob()}).catch(()=>{pdf=null;return null});
 dl=dl||(window.claude&&claude.use?claude.use('downloads'):Promise.resolve(null));
 const link=()=>{const l=document.createElement('a');l.className='go';l.href='resume.pdf';l.download='Areanna-Whittington-Resume.pdf';l.target='_blank';l.textContent='Open résumé PDF';b.replaceWith(l)};
 b.onclick=async()=>{if(!window.claude){const l=document.createElement('a');l.href='resume.pdf';l.download='Areanna-Whittington-Resume.pdf';document.body.append(l);l.click();l.remove();return}const d=await dl,data=await pdf;if(!d||!data)return link();try{await d.save({filename:'Areanna-Whittington-Resume.pdf',data});note.textContent='Saved.'}catch(e){if(e.code!='declined')link()}}}
function openLaptop(){hideCard();pop.className='lap';pop.innerHTML=laptop()+'<div class="row" style="justify-content:center"><button class="go" type="button">Close laptop</button></div>';pop.querySelector('.row button').onclick=()=>pop.close();wireLaptop(pop);pop.showModal()}
pop.onclick=e=>{if(e.target==pop)pop.close()};
const me=obj('me-work',388,180,96,103,'Areanna. Open About me',go('about'));me.id='me';
// hair sits on separate layers so it can move in the breeze
me.firstChild.className='body';['puffl','puffr'].forEach(n=>me.insertAdjacentHTML('afterbegin',`<img class="${n}" src="img/shop/me-${n}.webp" alt="">`));me.insertAdjacentHTML('beforeend','<img class="curl" src="img/shop/me-curl.webp" alt="">');
obj('counter',394,240,166,80);obj('laptop',390,175,53,30,'My laptop: turn it around to see my résumé',openLaptop);obj('phone',335,178,36,30,'Phone: contact me',go('contact'));
obj('desk',447,177,36,43);obj('painting',276,129,48,79,'Painting: see my achievements',openAwards);
tag(335,186,'Contact');tag(276,130,'Achievements').classList.add('wall');obj('monstera',276.2,235.3,69.7,69.9);
const sticker=document.createElement('span');sticker.id='sticker';sticker.textContent='Résumé';sticker.style.left=390/4.8+'%';sticker.style.top=160/2.7+'%';scene.append(sticker);
const say=document.createElement('a');say.id='say';say.href='#about';say.innerHTML='Say hi!<small>About me</small>';say.style.left=388/4.8+'%';say.style.top=80/2.7+'%';scene.append(say);
['work','blink','wave1','wave2'].forEach(n=>{new Image().src=`img/shop/me-${n}.webp`});
let waving=false,f=0;const pose=n=>{me.querySelector('.body').src=`img/shop/me-${n}.webp`};
const wave=on=>{waving=on;pose(on?'wave1':'work')};
me.onpointerenter=me.onfocus=say.onpointerenter=say.onfocus=()=>wave(true);me.onpointerleave=me.onblur=say.onpointerleave=say.onblur=()=>wave(false);
setInterval(()=>{if(waving&&!still)pose(++f%2?'wave2':'wave1')},320);
setInterval(()=>{if(!waving&&!still){pose('blink');setTimeout(()=>{if(!waving)pose('work')},1300)}},6000);
// ---------- entrance ----------
let timers=[];
function hello(){if(view!='home'||pop.open)return;pop.className='hello';pop.innerHTML=`<img src="img/portrait.png" alt="Areanna Whittington"><h2>Hi, I’m Areanna</h2><p class="role">Product designer and startup co-founder</p><p>Welcome to my little corner of the internet. Every plant has a story, and every story represents something I’ve helped grow.</p><div class="row"><button class="go" type="button" autofocus>Look around</button></div>`;pop.querySelector('button').onclick=()=>pop.close();pop.showModal()}
function leave(){timers.forEach(clearTimeout);SND.inside();$('intro').hidden=true;$('intro').className='';store.set('entered','1');hello()}
function enter(){if(still)return;timers.forEach(clearTimeout);const i=$('intro');i.className='';i.hidden=false;$('doorbtns').hidden=false;$('come').focus()}
function comeIn(){const i=$('intro');$('doorbtns').hidden=true;SND.quiet();SND.arrive();timers=[setTimeout(()=>{i.classList.add('open');SND.door()},1400),setTimeout(()=>i.classList.add('in'),2300),setTimeout(leave,3600)]}
$('come').onclick=comeIn;
$('skip').onclick=()=>{SND.quiet();leave()};$('replay').onclick=enter;addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('intro').hidden)leave()});
// ---------- pages ----------
let secs=[],prog=0,view='home';
const chips=items=>`<div class="chips">${items.map(x=>`<button type="button" aria-pressed="false">${x[0]}</button>`).join('')}</div>`;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]).replace(/\n/g,'<br>');
const zoomable=([src,cap,dk])=>`<figure><button type="button" class="zoom${dk?' dk':''}" aria-label="Enlarge: ${esc(cap)}"><img src="${src}" alt="${esc(cap)}" loading="lazy"></button><figcaption>${esc(cap)}</figcaption></figure>`;
const gallery=(items,cls)=>`<div class="gallery ${cls||''}${items.length==1?' one':''}">${items.map(zoomable).join('')}</div>`;
function block(b){const[t,x,y]=b;
 if(t=='p')return `<p>${esc(x)}</p>`;
 if(t=='kick')return `<p class="kick">${esc(x)}</p>`;
 if(t=='h')return `<h3>${esc(x)}</h3>`;
 if(t=='list')return x.every(i=>i[0])?`<ul class="cards">${x.map(([l,d])=>`<li><b>${esc(l)}</b><p>${esc(d)}</p></li>`).join('')}</ul>`:`<ul class="ticks">${x.map(([l,d])=>`<li>${l?`<b>${esc(l)}:</b> `:''}${esc(d)}</li>`).join('')}</ul>`;
 if(t=='quotes')return `<div class="quotes">${x.map(q=>`<blockquote>“${esc(q)}”</blockquote>`).join('')}</div>`;
 if(t=='fig')return gallery(x,y);
 if(t=='photos')return gallery(x,'photos');
 if(t=='video')return `<figure class="vid"><video controls playsinline preload="none" poster="${y}" src="${x}" aria-label="${esc(b[3])}"></video><figcaption>${esc(b[3])}</figcaption></figure>`;
 if(t=='link')return `<p><a class="visit-btn" href="${y}" target="_blank" rel="noopener">${esc(x)} ↗</a></p>`;
 if(t=='tabs')return `<div class="tabs"><div class="chips">${x.map(([n],i)=>`<button type="button" aria-pressed="${!i}">${esc(n)}</button>`).join('')}</div>${x.map(([n,items],i)=>`<div class="panel"${i?' hidden':''}>${['p','fig','video'].includes(items[0][0])?items.map(block).join(''):gallery(items)}</div>`).join('')}</div>`;
 return ''}
const zoomBox=document.createElement('dialog');zoomBox.id='zoomed';document.body.append(zoomBox);zoomBox.onclick=()=>zoomBox.close();
function wireMedia(m){m.querySelectorAll('.zoom').forEach(b=>b.onclick=()=>{const i=b.firstChild;zoomBox.innerHTML=`<figure class="${b.classList.contains('dk')?'dk':''}"><img src="${i.getAttribute('src')}" alt="${esc(i.alt)}"><figcaption>${esc(i.alt)}</figcaption></figure><button class="go" type="button">Close</button>`;zoomBox.showModal()});
 wireTabs(m)}
const facts=(p,keys)=>`<dl class="bar">${keys.map((k,i)=>`<div><dt>${k}</dt><dd>${esc(p.facts[i])}</dd></div>`).join('')}</dl>`;
const header=(p,title,lead)=>`<header class="masthead night"${p.night?` style="--head:${p.night[0]};--panel:${p.night[1]}"`:''}><div class="wrap top"><div><p class="crumb"><a href="#work">My work</a> / ${esc(p.n)}</p>${p.logo?`<div class="brand${p.logo[2]?' dk':''}"><img src="${(p.nl||p.logo)[0]}" alt="${esc(p.logo[1])}"></div>`:(p.n==title?'':`<p class="wordmark">${esc(p.n)}</p>`)}<h1>${esc(title)}</h1><p class="lead">${esc(lead)}</p>${p.link?`<a class="visit" href="${p.link[1]}" target="_blank" rel="noopener">${esc(p.link[0])} ↗</a>`:''}</div>${p.hero?`<div class="hero${p.hero[2]?' dk':''}"><img src="${p.hero[0]}" alt="${esc(p.hero[1])}"></div>`:''}</div></header>`;
const glance=p=>p.glance?`<div class="glance">${['The problem','What I did','Where it landed'].map((k,i)=>`<div><h2>${k}</h2><p>${esc(p.glance[i])}</p></div>`).join('')}</div>`:'';
const story=p=>`<div class="story"><nav class="toc" aria-label="Chapters"><ol>${p.s.map((s,i)=>`<li><button type="button"${i?'':' aria-current="true"'}>${esc(s[0])}</button></li>`).join('')}</ol></nav><div class="chapters">${p.s.map(([label,b,head],i)=>`<section><p class="eyebrow">Chapter ${i+1} · ${esc(label)}</p><h2>${esc(head)}</h2>${b.map(block).join('')}</section>`).join('')}</div></div>`;
const nextUp=id=>{const n=ids[(ids.indexOf(id)+1)%ids.length];return `<div class="next">${P[id]?`<a class="go" href="#${n}">Next story: ${esc(P[n].n)}</a>`:''}<a href="#work">See all work</a><a href="#home">Back to the shop</a></div>`};
const page=(p,id,title,lead,keys)=>header(p,title,lead)+`<div class="wrap">${facts(p,keys)}${glance(p)}${story(p)}${nextUp(id)}</div>`;
function marks(){const m=$('main'),list=[...m.querySelectorAll('.chapters section')],btn=[...m.querySelectorAll('.toc button')];if(!btn.length)return;
 let on=0;list.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)on=i});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)on=list.length-1;
 btn.forEach((b,i)=>{if(i!=on)return b.removeAttribute('aria-current');if(b.getAttribute('aria-current'))return;b.setAttribute('aria-current','true');const o=b.closest('ol');o.scrollTo({left:b.parentNode.offsetLeft-20})})}
addEventListener('scroll',marks,{passive:true});
function chapters(m){secs=[...m.querySelectorAll('.chapters section')];wireMedia(m);
 m.querySelectorAll('.toc button').forEach((b,i)=>b.onclick=()=>secs[i].scrollIntoView({behavior:still?'auto':'smooth'}))}
function study(id){const m=$('main'),p=P[id];m.innerHTML=page(p,id,p.title,p.lead,['My role','Team','Timeline','Tools']);chapters(m);prog=0}
function work(){return `<div class="workpage"><div class="pill"><h1>My work</h1></div><div class="work">${ids.map(id=>{const p=P[id],[line,skills,result]=W[id];return `<article style="--accent:${p.a}"><div class="thumb${p.hero[2]?' dk':''}"><img src="${p.hero[0]}" alt="${p.hero[1]}" loading="lazy"></div><div><h2>${p.n}</h2><p>${line}</p><p><b>${p.facts[0]}</b> · ${p.facts[2]}</p><div class="skills">${skills.map(s=>`<span>${s}</span>`).join('')}</div><p>${result}</p><div class="row"><a class="go" href="#${id}">View case study</a></div></div></article>`}).join('')}</div><h2 class="small-h">Smaller projects</h2><div class="sides">${Object.keys(Q).map(id=>`<article><h3>${Q[id].n}</h3><p>${Q[id].line}</p><a href="#${id}">See more</a></article>`).join('')}</div></div>`}
const ICON={yarn:'<svg viewBox="0 0 64 64"><circle cx="30" cy="32" r="20" fill="#c96b5a"/><path d="M13 24c12 2 26 12 32 24M11 34c11 1 20 8 25 17M22 14c12 4 23 15 27 26M16 46c6-14 18-26 32-28M24 50c4-10 12-18 24-22" fill="none" stroke="#8f3f36" stroke-width="2" stroke-linecap="round"/><path d="M47 45c8 6 12 2 14 12" fill="none" stroke="#c96b5a" stroke-width="3" stroke-linecap="round"/><path d="M8 58L40 8M56 58L24 8" stroke="#6b4a2a" stroke-width="3" stroke-linecap="round"/></svg>',
 pot:'<svg viewBox="0 0 64 64"><path d="M23 8h18l-3 9c12 6 17 15 14 26-2 9-7 13-10 15H22c-3-2-8-6-10-15-3-11 2-20 14-26z" fill="#c4683c" stroke="#552a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 35q9 6 18 0t18 0" fill="none" stroke="#f3e3b8" stroke-width="3"/><ellipse cx="32" cy="8" rx="9" ry="2.5" fill="#8a4527"/></svg>',
 nail:'<svg viewBox="0 0 64 64"><g stroke="#552a10" stroke-width="2"><path d="M10 54V24c0-18 16-18 16 0v30q-8 5-16 0z" fill="#e78ba0"/><path d="M31 56V18c0-18 17-18 17 0v38q-8 5-17 0z" fill="#b25a7a"/></g><path d="M15 26c0-7 2-9 4-10M37 21c0-8 2-10 4-11" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M55 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#e8b53f"/></svg>'};
const SAY={braid:'My Braid plant. Braid is where textured hair education grows.','campus-nav':'The Campus Nav plant, for finding your way.','money-byrd':'The MoneyByrd plant.',nascar:'The NASCAR plant, bright as race day.',vitality:'The Vitality plant.',desk:'A little counter flower.','side-1':'One of around 50 plants in my life.','side-2':'A tiny succulent.','side-3':'Still growing.',
 yarn:'I created my college’s Crochet and Knitting Club.',pot:'I enjoy making pottery.',nail:'Nailz by Arey is my press-on nail business.'};
const grab=(k,inner,cls='')=>`<button type="button" class="grab ${cls}" data-say="${SAY[k]}" aria-label="Pick up: ${SAY[k]}">${inner}</button>`;
const sprig=(n,cls)=>grab(n,`<img src="img/shop/${n}.webp" alt="" draggable="false">`,'sprig '+cls);
const awardList=()=>`<ul class="honor-list">${AWARDS.map(([y,t,d],i)=>`<li><span class="medal">${y||'★'}</span><div><b>${t}</b>${d?`<em>${d}</em>`:''}</div></li>`).join('')}</ul>`;
// one picture per article, in PRESS order: [image, css class]
const pressPic=()=>[['img/press/braid-chronicle.webp','photo'],['img/press/braid-team.webp','photo'],['img/press/nascar-street.webp','photo'],['img/press/nascar-kids-zone.webp','photo']];
const pressList=()=>{const pics=pressPic();return `<div class="carousel" role="group" aria-label="Featured articles"><ul class="track">${PRESS.map(([w,o,t,u],i)=>{const[src,c]=pics[i];return `<li><a href="${u}" target="_blank" rel="noopener" title="${t}"><span class="pic ${c}"><img src="${src}" alt=""></span><em>${o}${w?' · '+w:''}</em><b>${t}</b><span class="read">Read article ↗</span></a></li>`}).join('')}</ul><div class="turn"><button type="button" class="prev" aria-label="Previous article">‹</button><button type="button" class="play">❚❚ Pause</button><button type="button" class="next-a" aria-label="Next article">›</button></div></div>`};
function wireCarousel(root){root.querySelectorAll('.carousel').forEach(c=>{const t=c.querySelector('.track'),n=t.children.length,btn=c.querySelector('.play'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(c.dataset.on)return;c.dataset.on=1;
 // a second copy of the cards lets the row loop without a jump; screen readers and Tab skip it
 [...t.children].forEach(li=>{const d=li.cloneNode(true);d.setAttribute('aria-hidden','true');d.querySelector('a').tabIndex=-1;t.append(d)});
 const loop=()=>t.children[n].offsetLeft-t.children[0].offsetLeft,step=()=>t.children[1].offsetLeft-t.children[0].offsetLeft;
 let stopped=calm,over=false,wait=0,pos=0,last=0;
 const label=()=>{btn.textContent=stopped?'▶ Play':'❚❚ Pause'};label();
 btn.onclick=()=>{stopped=!stopped;label()};
 t.onpointerenter=t.onfocusin=t.ontouchstart=()=>{over=true};t.onpointerleave=t.onfocusout=()=>{over=false};t.ontouchend=t.ontouchcancel=()=>{over=false;wait=performance.now()+2500};
 const go=d=>{const L=loop();if(d<0&&t.scrollLeft<step())t.scrollLeft+=L;else if(d>0&&t.scrollLeft>=L)t.scrollLeft-=L;wait=performance.now()+2500;t.scrollBy({left:d*step(),behavior:calm?'auto':'smooth'})};
 c.querySelector('.prev').onclick=()=>go(-1);c.querySelector('.next-a').onclick=()=>go(1);
 const move=now=>{if(!c.isConnected)return;const dt=Math.min(now-last,50);last=now;
  if(stopped||over||now<wait||!t.clientWidth)pos=t.scrollLeft;else{pos=(pos+dt*.028)%loop();t.scrollLeft=pos}requestAnimationFrame(move)};
 requestAnimationFrame(t0=>{last=t0;requestAnimationFrame(move)})})}
const honors=()=>`<div class="tabs honors"><div class="chips"><button type="button" aria-pressed="true">Featured articles</button><button type="button" aria-pressed="false">Awards</button></div><div class="panel">${pressList()}</div><div class="panel" hidden>${awardList()}</div></div>`;
function wireTabs(root){wireCarousel(root);root.querySelectorAll('.tabs').forEach(t=>{const btn=[...t.querySelectorAll('.chips button')],pan=[...t.querySelectorAll('.panel')];btn.forEach((b,i)=>b.onclick=()=>{btn.forEach((x,k)=>x.setAttribute('aria-pressed',k==i));pan.forEach((x,k)=>{x.hidden=k!=i;if(x.hidden)x.querySelectorAll('video').forEach(v=>v.pause())})})})}
function aboutPage(){return `<div class="about"><div class="vine l" aria-hidden="true"></div><div class="vine r" aria-hidden="true"></div>
<p class="pill"><span>Who is Areanna?</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15.5 15.5L22 22"/></svg></p>
<p class="move-hint">Psst, some of these little things move. Drag them around. <button type="button" class="tidy">Tidy up</button></p>
<section class="card hero-me"><div class="photo"><img class="me-photo" src="img/portrait-about.webp" alt="Areanna Whittington">${sprig('braid','a')}${sprig('campus-nav','b')}</div>
<div class="intro"><h1>Hi, I’m Areanna!</h1><div><p>I’m an interaction and product designer. I like taking an idea and turning it into something useful that feels good to use.</p><p>To me, good design starts with understanding people. I’m a visual learner, and I love digging into who the user is and why they do the things they do. I’m also really into prototyping and animation, where an idea starts to move and feel real. So far, that’s taken me into mobile apps, websites and design systems.</p><p>I care about making things accessible and inclusive, especially for people whose needs are often overlooked. I’m still learning, and I love working with a team where everyone’s ideas have room to grow.</p><p>When I’m not designing, you’ll usually find me working on a creative project or business idea, or spending time with my plants.</p></div></div></section>
<div class="duo"><section class="profile">${sprig('desk','top')}<div class="inner"><h2>Areanna Whittington</h2><p>Turning ideas into reality.</p></div><div class="two"><a href="#resume">View résumé</a><a href="#contact">Contact me</a></div>
<div class="rings">${[['#home','side-1','My shop'],['#work','side-2','My work'],['#braid','braid','Braid']].map(([h,n,t])=>`<a href="${h}"><span><img src="img/shop/${n}.webp" alt=""></span>${t}</a>`).join('')}</div></section>
<section class="card words">${sprig('side-3','top')}<h2>Who’s Areanna?</h2><p>designer, co-founder, plant lover, gardener, crocheter, knitter, potter, nail artist, club founder, idea chaser, music fan, always growing.</p></section></div>
<h2 class="ff">Fun facts</h2>
<div class="facts-grid">
<section class="card fact big"><b>~50</b><h3>Plants at home</h3><p>I have a passion for gardening, if it wasn’t noticeable.</p>${sprig('money-byrd','side')}</section>
<section class="card fact">${grab('nail',ICON.nail,'icon')}<h3>Nailz by Arey</h3><p>I have my own press-on nail business.</p></section>
<section class="card fact dark">${grab('pot',ICON.pot,'icon')}<h3>Making things</h3><p>I enjoy making pottery and have recently started exploring interior design.</p></section>
<section class="card fact dark wide">${grab('yarn',ICON.yarn,'icon')}<h3>Club president</h3><p>I created the Crochet and Knitting Club at my college and served as its president.</p></section>
<section class="card player"><button class="record" type="button" aria-label="Play or pause the shop music"><span class="disc"><i>A</i></span><span class="arm"></span></button>
<div><h3>On repeat</h3><p class="artists">Doechii &amp; ChloTheGod</p><p>My favorite artists right now.</p><button class="go" id="spin" type="button">Play the shop lofi</button></div></section>
</div>
<h2 class="ff">Featured &amp; achievements</h2>
<section class="card honor-card">${honors()}</section></div>`}
let lift=50;
function grabbable(el,m){let x=0,y=0,sx,sy,moved;const set=()=>el.style.translate=x+'px '+y+'px';
 const say=()=>{m.querySelectorAll('.bubble').forEach(b=>b.remove());const b=document.createElement('p'),r=el.getBoundingClientRect(),o=m.querySelector('.about').getBoundingClientRect();b.className='bubble';b.setAttribute('role','status');b.textContent=el.dataset.say;m.querySelector('.about').append(b);
  b.style.left=Math.max(0,Math.min(o.width-b.offsetWidth,r.left-o.left+r.width/2-b.offsetWidth/2))+'px';b.style.top=r.top-o.top-b.offsetHeight-8+'px';setTimeout(()=>b.remove(),3200)};
 el.onpointerdown=e=>{sx=e.clientX-x;sy=e.clientY-y;moved=0;el.setPointerCapture(e.pointerId);el.classList.add('held');el.style.zIndex=++lift};
 el.onpointermove=e=>{if(!el.classList.contains('held'))return;const nx=e.clientX-sx,ny=e.clientY-sy;if(Math.hypot(nx-x,ny-y)>2)moved=1;if(!moved)return;x=nx;y=ny;set()};
 el.onpointerup=el.onpointercancel=()=>{if(!el.classList.contains('held'))return;el.classList.remove('held');moved?SND.plop():say()};
 el.onclick=e=>{if(!e.detail)say()};
 el.onkeydown=e=>{const d={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];if(!d)return;e.preventDefault();x+=d[0];y+=d[1];el.style.zIndex=++lift;set()};
 el.tidy=()=>{x=y=0;set();el.style.zIndex=''}}
function wireAbout(m){wireTabs(m);const things=[...m.querySelectorAll('.grab')];things.forEach(el=>grabbable(el,m));m.querySelector('.tidy').onclick=()=>things.forEach(el=>el.tidy());const t=()=>SND.music(!SND.playing());m.querySelector('.record').onclick=t;const b=m.querySelector('#spin');b.onclick=t;if(!wireAbout.on){wireAbout.on=1;SND.watch(v=>{const s=document.getElementById('spin');if(s)s.textContent=v?'Pause the shop lofi':'Play the shop lofi'})}b.textContent=SND.playing()?'Pause the shop lofi':'Play the shop lofi'}
const PAGES={work,
about:aboutPage,
resume:()=>`<div class="about resume"><span class="vine l" aria-hidden="true"></span><span class="vine r" aria-hidden="true"></span><div class="pill"><h1>My résumé</h1></div><section class="card desk-card"><img class="peek left" src="img/shop/money-byrd.webp" alt=""><img class="peek right" src="img/shop/nascar.webp" alt=""><div class="dl-row"><button class="go dl" type="button">Download résumé</button><span class="note" aria-live="polite"></span></div><img class="sheet" src="img/resume-1.webp" alt="Areanna Whittington’s résumé. Download the PDF to read it with selectable text."><p class="after"><a href="#contact">Like what you see? Leave me a note</a></p></section></div>`,
contact:contactPage};
// ---------- corner plant: seed, sprout, leaves, flower, painted as you scroll ----------
const BLOOM={braid:['#c23c92','#8a2468',7],'money-byrd':['#d9f0cf','#7fb68a',8],nascar:['#f2503c','#b81c2c',6],vitality:['#fffaf0','#c9dfae',7],'campus-nav':['#f7b6c4','#d9517a',8]};
function grow(time){const c=$('grow'),phone=innerWidth<=760,d=Math.min(2,devicePixelRatio),W=c.clientWidth,H=c.clientHeight;if(!W)return;if(c.width!=Math.round(W*d)||c.height!=Math.round(H*d)){c.width=W*d;c.height=H*d}
 const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);g.lineCap='round';
 const max=document.documentElement.scrollHeight-innerHeight,t=max>0?cl(scrollY/max):0;prog=still?t:prog+(t-prog)*.09;
 const k=phone?.55:1,x0=phone?30:70,base=H-26*k,top=phone?H*.34:H*.13,sway=y=>still?0:Math.sin(time/1100+y/90)*3*cl((base-y)/200),X=y=>x0+Math.sin((base-y)/58)*9*k+sway(y);
 const fill=(x,y,a,b)=>{const q=g.createLinearGradient(x,y,a,b);return q};
 const leaf=(x,y,ang,len)=>{if(len<2)return;g.save();g.translate(x,y);g.rotate(ang);const q=fill(0,0,len,0);q.addColorStop(0,'#2f7a40');q.addColorStop(1,'#a4cf5c');g.fillStyle=q;g.strokeStyle='#24492c';g.lineWidth=1.2;
  g.beginPath();g.moveTo(0,0);g.bezierCurveTo(len*.25,-len*.44,len*.75,-len*.34,len,0);g.bezierCurveTo(len*.7,len*.3,len*.25,len*.38,0,0);g.fill();g.stroke();g.strokeStyle='rgba(235,250,190,.75)';g.beginPath();g.moveTo(3,0);g.quadraticCurveTo(len*.5,-len*.07,len*.82,0);g.stroke();g.restore()};
 g.fillStyle='#7a5236';g.beginPath();g.ellipse(x0,base+8*k,42*k,12*k,0,0,7);g.fill();
 const open=cl((prog-.005)/.04),seed=()=>{g.save();g.translate(x0,base-4*k);g.rotate(-.25);g.fillStyle='#b97f4a';g.strokeStyle='#5a3426';g.lineWidth=1.4;g.beginPath();g.ellipse(0,0,13*k,17*k,0,0,7);g.fill();g.stroke();
  g.fillStyle='rgba(255,225,170,.55)';g.beginPath();g.ellipse(-4*k,-6*k,4*k,6*k,0,0,7);g.fill();if(open>0){g.beginPath();g.moveTo(1,-16*k);g.lineTo(-3*k,-7*k);g.lineTo(3*k,-1*k);g.lineTo(-1*k,-1*k+9*k*open);g.stroke()}g.restore()};
 seed();if(prog<.02)return;
 const tip=base-14*k-(base-14*k-top)*cl((prog-.02)/.9);
 for(const[w,col]of[[8,'#2b5a2c'],[5,'#5f9c3f'],[1.6,'#b4d96a']]){g.strokeStyle=col;g.lineWidth=w*k;g.beginPath();g.moveTo(X(base-10*k),base-10*k);for(let y=base-14*k;y>tip;y-=5)g.lineTo(X(y),y);g.lineTo(X(tip),tip);g.stroke()}
 for(let i=0,y=base-46*k;y>tip+6;i++,y-=44*k){const o=cl((y-tip)/55),right=i%2==0;leaf(X(y),y,(right?-.5:Math.PI+.5)+(still?0:Math.sin(time/900+i)*.06),(56-i%3*7)*k*o)}
 leaf(X(tip),tip,-2.2,20*k);leaf(X(tip),tip,-.9,20*k);
 const b=cl((prog-.83)/.15);if(b>0){const[c1,c2,n]=BLOOM[view],r=34*k*b;g.save();g.translate(X(tip),tip);g.rotate(b*1.4);for(let i=0;i<n;i++){g.rotate(Math.PI*2/n);const q=fill(0,0,r,0);q.addColorStop(0,c2);q.addColorStop(1,c1);g.fillStyle=q;g.strokeStyle=c2;g.lineWidth=1.2;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(r*.4,-r*.55,r*1.15,-r*.4,r,0);g.bezierCurveTo(r*1.15,r*.4,r*.4,r*.55,0,0);g.fill();g.stroke()}g.fillStyle='#ffd45a';g.beginPath();g.arc(0,0,r*.24,0,7);g.fill();g.restore()}}
// ---------- routing ----------
function side(id){const p=Q[id];return page(p,id,p.n,p.line,p.keys||['My role','Timeline','Tools'])}
// music belongs to the shop: it stops on other pages and comes back on return
let resume=false;
function shopMusic(home){$('sound').hidden=!home;if(!home){if(SND.playing()){resume=true;SND.music(false)}}else if(resume){resume=false;SND.music(true)}}
// ---------- contact ----------
// Web3Forms sends the note to the inbox this key was made for. The key is meant to be public.
const FORM_KEY='e083e7d0-df67-4f48-955a-59402ee939f1';
function contactPage(){const vine=side=>`<span class="vine ${side}" aria-hidden="true"></span>`,
 field=(id,label,type,auto,ph)=>`<label for="c-${id}">${label}</label><input id="c-${id}" name="${id}" type="${type}" autocomplete="${auto}" placeholder="${ph}" required>`;
 return `<div class="about contact">${vine('l')}${vine('r')}
<div class="pill"><h1>Let’s grow something together</h1></div>
<form class="card note-card" novalidate><img class="peek left" src="img/shop/braid.webp" alt=""><img class="peek right" src="img/shop/campus-nav.webp" alt="">
<p class="hand">Leave me a note</p>
<div class="pair"><div>${field('name','Your name','text','name','What should I call you?')}</div><div>${field('email','Your email','email','email','Where can I write back?')}</div></div>
<label for="c-message">Your message</label><textarea id="c-message" name="message" rows="5" placeholder="Tell me about the role, the project or your favorite plant." required></textarea>
<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none"><button class="send" type="submit">Send my note 🌱</button><p class="status" role="status"></p></form>
<section class="card elsewhere"><h2>Find me elsewhere</h2><div class="links"><a href="https://www.linkedin.com/in/areannawhittington" target="_blank" rel="noopener">LinkedIn</a><a href="mailto:areannawhittington@gmail.com">Gmail</a><button class="go dl" type="button">Download résumé</button></div><p class="mail">areannawhittington@gmail.com</p><p class="note" aria-live="polite"></p></section>
</div>`}
function wireContact(m){wireLaptop(m);const f=m.querySelector('form'),st=f.querySelector('.status');
 f.onsubmit=async e=>{e.preventDefault();const bad=[...f.querySelectorAll('input,textarea')].find(x=>!x.value.trim()||!x.checkValidity());
  if(bad){bad.focus();st.textContent=bad.type=='email'&&bad.value?'That email looks a little off. Can you check it?':'Please fill in every box first.';return}
  const d=Object.fromEntries(new FormData(f));
  // the Claude preview can't reach outside services, so it opens an email instead
  if(FORM_KEY&&!window.claude){const btn=f.querySelector('.send');btn.disabled=true;st.textContent='Sending…';
   try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...d,access_key:FORM_KEY,subject:'Portfolio note from '+d.name,from_name:'Grow with Areanna'})});
    if(!(await r.json()).success)throw 0;f.reset();st.textContent='Thank you! Your note is on its way.'}
   catch(x){st.textContent='That didn’t send. Please email areannawhittington@gmail.com.'}
   btn.disabled=false;return}
  location.href='mailto:areannawhittington@gmail.com?subject='+encodeURIComponent('A note from '+d.name)+'&body='+encodeURIComponent(d.message+'\n\n'+d.name+'\n'+d.email);
  st.textContent='Your email app should open with your note. If it doesn’t, write to areannawhittington@gmail.com.'}}
function route(){const id=location.hash.slice(1);view=P[id]||Q[id]||PAGES[id]?id:'home';
 shopMusic(view=='home');
 const p=P[view],home=view=='home';document.documentElement.style.setProperty('--accent',p?p.a:'#8a4527');$('home').hidden=!home;const m=$('main');m.hidden=home;m.className=p?'study':Q[view]?'small':'';$('grow').hidden=!p;secs=[];
 if(zoomBox.open)zoomBox.close();if(pop.open)pop.close();wave(false);
 hideCard();if(p)study(view);else if(!home){m.innerHTML=Q[view]?side(view):PAGES[view]();if(Q[view]){chapters(m);secs=[]}else wireMedia(m)}if(view=='resume')wireLaptop(m);if(view=='about')wireAbout(m);if(view=='contact')wireContact(m);
 document.querySelectorAll('nav a').forEach(a=>a.hash=='#'+view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 scrollTo(0,0);if(home){const s=$('scroller');s.scrollLeft=0}}
addEventListener('hashchange',route);route();
if(view=='home'){if(!store.get('entered')&&!still)enter();else hello()}
(function frame(t){if(P[view])grow(t||0);requestAnimationFrame(frame)})();
if(touch)document.querySelector('#welcome p').textContent='Tap a plant to see its story.';

// petals on the breeze
for(let i=0;i<14;i++){const p=document.createElement('i');p.style.left=(i*71%97)+'%';p.style.animationDelay=-(i*1.7%9)+'s';p.setAttribute('aria-hidden','true');document.getElementById('front').appendChild(p)}
// keep the chapter menu flush under the top menu
const fitNav=()=>document.documentElement.style.setProperty('--navh',document.querySelector('nav').offsetHeight+'px');addEventListener('resize',fitNav);document.fonts.ready.then(fitNav);fitNav();

$('sound').onclick=()=>SND.music(!SND.playing());
SND.watch(v=>{const b=$('sound');b.textContent=v?'♪ Music on':'♪ Music off';b.setAttribute('aria-pressed',v);document.body.classList.toggle('playing',v)});
