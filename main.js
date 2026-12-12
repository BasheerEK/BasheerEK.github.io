const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(pointer:coarse)').matches,G=window.gsap;
/* theme */
const root=document.documentElement;let TH='';try{TH=localStorage.getItem('be-theme')||''}catch(e){}if(TH!=='light'&&TH!=='dark')TH=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';const setTh=t=>{TH=t;root.dataset.theme=t;root.style.colorScheme=t;const l=document.getElementById('thl');if(l)l.textContent=t==='dark'?'Dark':'Light';try{localStorage.setItem('be-theme',t)}catch(e){}};root.dataset.theme=TH;
document.getElementById('th').addEventListener('click',()=>setTh(TH==='dark'?'light':'dark'));setTh(TH);
$('#bu').onclick=()=>$('#pill').classList.toggle('open');$$('#pill a').forEach(a=>a.addEventListener('click',()=>$('#pill').classList.remove('open')));
/* data */
const V={
gauge:()=>`<svg viewBox="0 0 300 190"><path d="M30 160A120 120 0 0 1 270 160" fill="none" stroke="var(--line)" stroke-width="22"/><path d="M30 160A120 120 0 0 1 270 160" fill="none" stroke="var(--lime)" stroke-width="22" pathLength="100" stroke-dasharray="20.37 100"/><line x1="${150-106*Math.cos(.15*Math.PI)}" y1="${160-106*Math.sin(.15*Math.PI)}" x2="${150-136*Math.cos(.15*Math.PI)}" y2="${160-136*Math.sin(.15*Math.PI)}" stroke="var(--ink)" stroke-width="3"/><text x="150" y="150" text-anchor="middle" font-family="Space Grotesk" font-size="46" font-weight="500" fill="var(--ink)">20.37%</text><text x="150" y="178" text-anchor="middle" font-family="DM Mono" font-size="11" fill="var(--mute)">TARGET 15% · +5.37 PTS</text></svg>`,
bars:()=>`<svg viewBox="0 0 300 170">${[['Electronics',51],['Other',49]].map((d,i)=>`<rect x="0" y="${20+i*60}" width="${d[1]*5.4}" height="38" rx="6" fill="${i?'var(--line)':'var(--lime)'}"/><text x="8" y="${44+i*60}" font-family="DM Mono" font-size="12" fill="${i?'var(--ink)':'#171715'}">${d[0]}</text>`).join('')}<text x="0" y="160" font-family="DM Mono" font-size="11" fill="var(--mute)">ELECTRONICS ≈ 51% OF SALES · 36–45 ≈ 23%</text></svg>`,
pages:()=>`<svg viewBox="0 0 300 170">${Array.from({length:20},(_,i)=>`<rect x="${(i%5)*60}" y="${Math.floor(i/5)*42}" width="54" height="36" rx="6" fill="${i%7==0?'var(--lime)':'none'}" stroke="var(--ink)" stroke-opacity=".35"/>`).join('')}<text x="0" y="168" font-family="DM Mono" font-size="11" fill="var(--mute)">20 VISUALS · 10 PAGES</text></svg>`};
const P=[
{n:'01',t:'Bank Customer Churn Dashboard',cat:'Power BI dashboard',tools:['Power BI','DAX'],v:'gauge',ov:'A Power BI dashboard that shows where a bank’s customers are leaving.',ob:'Understand how far churn sits from a 15% target and which segments drive it.',da:'10,000 bank customer records, with segment fields created for age group, active status, card status and product.',ap:['Wrote DAX measures: Churn Rate (DIVIDE, CALCULATE, COUNTROWS) and Target Churn Rate.','Analysed churn by country, gender, age group and product with donut charts, a combo chart, a country map and a Churn Status slicer.'],fi:'The churn gauge shows 20.37% overall churn against the 15% target: 5.37 points above goal.',ou:'An interactive churn dashboard.'},
{n:'02',t:'Retail Sales Analysis Dashboard',cat:'Excel analytics · Published on LinkedIn',tools:['Excel','PivotTables','PivotCharts','Slicers'],v:'bars',ov:'An interactive Excel dashboard built from raw retail orders.',ob:'See what drives sales and which customer groups contribute most.',da:'49,222 order records across 18 fields, cleaned and prepared, with age-group segments created.',ap:['Built 10 PivotTables, 6 PivotCharts, 5 slicers and a timeline filter.','KPI cards track Total Sales (3.4M), Orders (49.2K), Units Sold (92.6K) and Return Rate (3.06%).'],fi:'Electronics drives about 51% of sales; the 36–45 age group is the top contributor (about 23%).',ou:'An interactive sales dashboard, published on LinkedIn.'},
{n:'03',t:'Sales Performance Report',cat:'Power BI report · Published on LinkedIn',tools:['Power BI'],v:'pages',ov:'A 10-page Power BI report with 20 data visuals.',ob:'Track Revenue, Profit and Quantity against a Sales Target.',da:'Sales data modelled for KPI, geographic and funnel views.',ap:['KPI cards for Revenue, Profit and Quantity, and gauges against Sales Target.','Maps, funnel, waterfall and treemap, with slicers, bookmarks and navigation buttons.'],fi:'',ou:'A navigable multi-page report, published on LinkedIn.'}];
$('#tr').innerHTML=P.map((p,i)=>`<article class="pj" tabindex="0" role="button" aria-label="Open case study: ${p.t}" data-i="${i}"><div><div class="nu">${p.n}</div><h3>${p.t}</h3><p>${p.ov}</p><div class="tg m">${p.tools.map(t=>`<span>${t}</span>`).join('')}</div></div><div class="vz" aria-hidden="true">${V[p.v]()}</div><span class="more m">Case study →</span></article>`).join('');
const md=$('#md');function openCase(i){const p=P[i];$('#mc').innerHTML=`<div class="lab m"><span>${p.n}</span><span>${p.cat}</span></div><h2 style="font-size:clamp(36px,7vw,96px)">${p.t}</h2><div class="vz" style="max-width:720px">${V[p.v]()}</div><div class="cs"><div class="m" style="color:var(--mute)">Case study<br><br>${p.tools.join(' · ')}</div><div><div class="b"><h4>Overview</h4><p>${p.ov}</p></div><div class="b"><h4>Objective</h4><p>${p.ob}</p></div><div class="b"><h4>Data</h4><p>${p.da}</p></div><div class="b"><h4>Analysis &amp; approach</h4><ul>${p.ap.map(a=>`<li>${a}</li>`).join('')}</ul></div>${p.fi?`<div class="b"><h4>Key finding</h4><p>${p.fi}</p></div>`:''}<div class="b"><h4>Deliverable</h4><p>${p.ou}</p></div><div class="b"><h4>Links &amp; screenshots</h4><p>No public project link or screenshots are attached yet. See my <a href="https://github.com/BasheerEK" target="_blank" rel="noopener" style="color:var(--at)">GitHub</a> and <a href="https://linkedin.com/in/basheer-ek-a64946324" target="_blank" rel="noopener" style="color:var(--at)">LinkedIn</a>.</p></div></div></div>`;md.classList.add('on');md.scrollTop=0;document.body.style.overflow='hidden';$('#cx').focus();if(G&&!rm)G.from('#mc>*',{y:40,opacity:0,stagger:.08,duration:.7,ease:'power3.out'})}
$$('.pj').forEach(e=>{const f=()=>openCase(+e.dataset.i);e.onclick=f;e.onkeydown=k=>{if(k.key==='Enter')f()}});
const cl=()=>{md.classList.remove('on');document.body.style.overflow=''};$('#cx').onclick=cl;addEventListener('keydown',e=>{if(e.key==='Escape')cl()});
/* approach */
const S=[['Understand','Clarify the business question, who asks it and what decision it should support.'],['Investigate','Explore the raw data: missing values, duplicates, formatting, odd records.'],['Analyze','Segment, measure and compare with PivotTables, DAX and KPIs.'],['Interpret','Turn patterns into a plain-language finding anyone can act on.'],['Solve','Deliver a clear dashboard or report that supports the decision.']];
$('.st').insertAdjacentHTML('beforeend',S.map((s,i)=>`<div class="s"><div class="n m">0${i+1}</div><div class="c"><h3>${s[0]}</h3><p>${s[1]}</p></div></div>`).join(''));
/* toolkit */
const K=[['Data analytics','Where most of my practice lives.',['Data Cleaning','Exploratory Analysis','KPI Reporting','Churn Analysis',['Python · in training']]],['Business intelligence','Dashboards and DAX.',['Power BI','DAX','Power BI Desktop']],['Excel','Interactive reporting.',['PivotTables','PivotCharts','Slicers','Dashboards']],['Databases','',[['SQL · in training']]],['Web & dev','Used to maintain the IEDC website.',['JavaScript','HTML/CSS','React','Tailwind CSS','Git','GitHub','VS Code']],['Working style','',['Problem Solving','Critical Thinking','Collaboration','Project Coordination','Stakeholder Communication','Time Management']]];
$('#kg').innerHTML=K.map(k=>`<div class="kc"><h3>${k[0]}</h3><p>${k[1]}</p><div class="ch">${k[2].map(c=>Array.isArray(c)?`<span class="tr2">${c[0]}</span>`:`<span>${c}</span>`).join('')}</div></div>`).join('');
/* form */
$('#fm').onsubmit=e=>{e.preventDefault();const n=$('#n').value,em=$('#e').value,m=$('#ms').value;window.open('https://mail.google.com/mail/?view=cm&fs=1&to=mhdbasheerek05@gmail.com&su='+encodeURIComponent('Hello from '+n)+'&body='+encodeURIComponent(m+'\n\n— '+n+' ('+em+')'),'_blank','noopener');$('#st').textContent='Opening Gmail in a new tab. If nothing opens, use Copy email address.'};
const cpy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){const x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}x.remove();return ok}};
document.getElementById('cp').addEventListener('click',async e=>{e.preventDefault();const ok=await cpy('mhdbasheerek05@gmail.com');$('#st').textContent=ok?'Email address copied.':'My email: mhdbasheerek05@gmail.com'});
document.getElementById('wa').addEventListener('click',()=>{const f=document.getElementById('fm');if(!f.reportValidity())return;window.open('https://wa.me/918137827408?text='+encodeURIComponent('Hi Basheer, I’m '+$('#n').value+' ('+$('#e').value+'). '+$('#ms').value),'_blank','noopener');$('#st').textContent='Opening WhatsApp…'});
/* split words */
$$('[data-sp]').forEach(h=>{const w=(n)=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t)}else{const o=document.createElement('span');o.className='wd';o.innerHTML='<span>'+t+'</span>';f.append(o)}});c.replaceWith(f)}else if(c.childNodes.length)w(c)})};w(h)});
/* active nav */
const links=$$('#pill a'),io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});$$('section[id]').forEach(s=>io.observe(s));
/* motion */
const st=$$('.s');
if(G&&!rm){G.registerPlugin(ScrollTrigger);
const pn=$('#pn'),o={v:0},tl=G.timeline();
tl.from('.pb .bb',{scaleX:0,transformOrigin:'0 50%',duration:.8,stagger:.12,ease:'power3.out'}).to(o,{v:100,duration:.9,ease:'power1.inOut',onUpdate:()=>pn.textContent=Math.round(o.v)},0).to('#pl .br',{scaleX:1,duration:.9,ease:'power1.inOut'},0)
.to('#pl',{yPercent:-100,duration:.8,ease:'power4.inOut'},'+=.1')
.from('h1 .sl>span',{yPercent:110,duration:1.1,stagger:.12,ease:'power4.out'},'-=.3').from('.card',{y:60,opacity:0,duration:1,ease:'power3.out'},'-=.8').from('.hb>*',{y:30,opacity:0,stagger:.1,duration:.8},'-=.7');
$$('[data-sp]').forEach(h=>G.from(h.querySelectorAll('.wd>span'),{yPercent:110,duration:.9,stagger:.05,ease:'power4.out',scrollTrigger:{trigger:h,start:'top 88%',once:true}}));
G.utils.toArray('.facts div,.ji,.hl div,.kc').forEach(e=>G.from(e,{y:50,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 90%',once:true}}));
G.to('.orb',{yPercent:40,scrollTrigger:{trigger:'#home',scrub:true,start:'top top',end:'bottom top'}});

G.to('#ri',{scaleY:1,ease:'none',scrollTrigger:{trigger:'.st',start:'top 60%',end:'bottom 60%',scrub:true}});
st.forEach(s=>ScrollTrigger.create({trigger:s.querySelector('.c'),start:'top 62%',end:'bottom 62%',onToggle:x=>s.classList.toggle('on',x.isActive)}));
G.to('#jt',{'--p':'100%',ease:'none',scrollTrigger:{trigger:'#jt',start:'top 75%',end:'bottom 60%',scrub:true}});
const mm=G.matchMedia();mm.add('(min-width:901px)',()=>{const tr=$('#tr');G.to(tr,{x:()=>-(tr.scrollWidth-innerWidth+22),ease:'none',scrollTrigger:{trigger:'#work',pin:true,refreshPriority:1,scrub:.7,start:'top top',end:()=>'+='+(tr.scrollWidth-innerWidth),invalidateOnRefresh:true}});
});
}else{$('#pl').style.display='none';st.forEach(s=>s.classList.add('on'))}
setTimeout(()=>{if(!G)$('#pl').style.display='none'},400);
/* cursor + magnetic */
if(!touch&&!rm){const c=$('#cu');addEventListener('mousemove',e=>{c.style.opacity=1;c.style.transform=`translate(${e.clientX-7}px,${e.clientY-7}px)`});$$('a,button:not(.ib),.pj,.ch span').forEach(e=>{e.addEventListener('mouseenter',()=>c.classList.add('h'));e.addEventListener('mouseleave',()=>c.classList.remove('h'))});
$$('.btn').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')})}
/* recalculate scroll triggers once the pinned gallery spacing exists */
if(window.ScrollTrigger){const rf=()=>ScrollTrigger.refresh();if(document.readyState==='complete')setTimeout(rf,100);else addEventListener('load',()=>setTimeout(rf,150));document.fonts&&document.fonts.ready.then(()=>setTimeout(rf,100))}

/* Play with the numbers: arithmetic on the churn dashboard headline figures */
(()=>{const r=document.getElementById('tgt');if(!r)return;const N=10000,A=20.37,fmt=n=>n.toLocaleString('en-US');
const set=()=>{const t=+r.value;document.getElementById('pmark').style.left=(t/30*100)+'%';document.getElementById('tv').textContent=t.toFixed(1)+'%';
const cur=Math.round(A/100*N),tg=Math.round(t/100*N),gap=cur-tg;document.getElementById('pa').textContent=fmt(cur);document.getElementById('pt').textContent=fmt(tg);
document.getElementById('pg').innerHTML=gap>0?'About <em>'+fmt(gap)+'</em> fewer customers would need to leave to hit this target.':gap===0?'That is right where the dashboard sits today.':'Already better than this target by <em>'+fmt(-gap)+'</em> customers.'};
r.addEventListener('input',set);set()})();
/* Footer: the name as a live bar chart. Letters rise like bars and swell near the cursor. */
(()=>{const nm=document.getElementById('nm');if(!nm)return;const L=[];
['MUHAMMED','BASHEER EK'].forEach(t=>{const d=document.createElement('div');d.className='ln';[...t].forEach(c=>{const i=document.createElement('i');i.textContent=c===' '?'\u00a0':c;i.setAttribute('aria-hidden','true');d.appendChild(i);L.push({el:i,s:0})});nm.appendChild(d)});
if(matchMedia('(prefers-reduced-motion:reduce)').matches){L.forEach(o=>o.el.style.transform='none');return}
let px=null,last=0,t0=null,on=false,run=false;const sec=document.getElementById('contact');
sec.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;px=e.clientX;last=performance.now()});sec.addEventListener('pointerleave',()=>px=null);
const loop=()=>{if(!on){run=false;return}const now=performance.now(),act=px!==null&&now-last<2500;
L.forEach((o,i)=>{const r=o.el.getBoundingClientRect();let x;if(act){const d=px-(r.left+r.width/2);x=.5*Math.exp(-(d*d)/(2*150*150))}else x=.1+.08*Math.sin(now/700+i*.55);
const a=Math.min(1,Math.max(0,(now-t0-i*55)/500)),e=1-Math.pow(1-a,3);o.s+=(e*(1+x)-o.s)*.18;o.el.style.transform='scaleY('+Math.max(o.s,.001)+')'});requestAnimationFrame(loop)};
new IntersectionObserver(es=>{on=es[0].isIntersecting;if(on){if(t0===null)t0=performance.now();if(!run){run=true;loop()}}},{threshold:.2}).observe(nm)})();
