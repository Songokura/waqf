const IMG={mosque:'photo-1564769625905-50e93615e769',mosque2:'photo-1542816417-0983c9c9ad53',kids:'photo-1488521787991-ed7bbaae773c',quran:'img/quran-project.jpg',school:'photo-1503676260728-1c00da094a0b',hands:'photo-1532629345422-7515f3d16bb6',help:'photo-1593113598332-cd288d649433',water:'img/water.webp',team:'photo-1559027615-cd4628902d4a',volunteer:'photo-1469571486292-0ba58a3f068b',books:'img/book-light.webp',biz:'photo-1521791136064-7986c2920216',report:'photo-1554224155-6726b3ff858f',mic:'photo-1590602847861-f357a9332bbc',steppe:'photo-1500382017468-9049fed747ef',lamp:'photo-1519817650390-64a93db51149',city:'photo-1519817650390-64a93db51149',vr:'photo-1593508512255-86ab42a8e620',watch:'photo-1523275335684-37898b6baf30',meat:'img/meat.webp',led:'',phone:'photo-1512941937669-90a1b58e7e9c',shop:'photo-1604719312566-8912e9227c6a',clothes:'photo-1445205170230-053b83016050',game:'photo-1503454537195-1dcabb73ffb9',forum:'photo-1540575467063-178a50c2df87',bottle:'photo-1548839140-29a749e1cf4d',prayer:'img/namaz-real.webp',namaz2:'img/namaz-road.webp',namaz3:'img/namaz-side.webp',bookdark:'img/book-dark.webp',bookcover:'img/book-cover.webp',bookevent:'img/waqf-book.jpg',waqfnama:'img/hero-waqfnama.jpg',cert:'img/quran-cert.jpg'};
const D=window.WAQF||{},C=n=>(D.items&&D.items[n])||[],S=D.settings||{};
/* тіл: қазақша мәтін - кілт, аудармасы /lang/<тіл>.js файлында (WAQF_TR); мәтіндер мен атрибуттар бетке шыққан сәтте аударылады */
const LANG=D.lang||'kk',DIC=Object.assign({},window.WAQF_TR,D.ov),TRON=(D.lang||'kk')!='kk'||Object.keys(DIC).length>0,PRE=LANG=='kk'?'':'/'+LANG;
const T=(s,...a)=>{let r=Object.hasOwn(DIC,s)?DIC[s]:s;a.forEach((v,i)=>{r=r.split('{'+i+'}').join(v)});return r};
function tr(root){if(!TRON||!root)return;const w=document.createTreeWalker(root,5);let n=root;do{
  if(n.nodeType==3){const k=n.data.replace(/\s+/g,' ').trim();if(k&&Object.hasOwn(DIC,k)&&!/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode&&n.parentNode.nodeName)){const p=n.parentNode;if(p&&p.nodeName=='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',k);n.data=n.data.replace(/\S[\s\S]*\S|\S/,()=>DIC[k])}}
  else if(n.nodeType==1){for(const a of ['placeholder','aria-label','alt','title']){const v=n.getAttribute(a);if(v&&Object.hasOwn(DIC,v))n.setAttribute(a,DIC[v])}
   if(n.nodeName=='A'&&!n.dataset.lang){const h=n.getAttribute('href')||'';if(/^\/(?!\/|(?:ru|en|m|img|admin)(?:\/|$))/.test(h))n.setAttribute('href',PRE+h)}}
 }while(n=w.nextNode())}
if(TRON)new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(tr))).observe(document.body,{childList:true,subtree:true});
document.querySelectorAll('[data-lang]').forEach(a=>a.addEventListener('click',()=>{a.href=a.getAttribute('href').split('#')[0]+location.hash}));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=v=>{v=String(v||'').trim();return /^(https?:\/\/|\/(?!\/)|#)/i.test(v)?v:''};
const digits=v=>String(v||'').replace(/\D/g,'').replace(/^8(?=\d{10}$)/,'7'),telOf=v=>'+'+digits(v),TEL=telOf(S.phone),WA=digits(S.whatsapp||S.phone);
const SOC=[['Instagram','IG',url(S.instagram)],['YouTube','YT',url(S.youtube)],['Telegram','TG',url(S.telegram)],['Facebook','FB',url(S.facebook)],['TikTok','TT',url(S.tiktok)]].filter(x=>x[2]);
/* сурет: IMG кілті немесе толық мекенжай */
const src0=(v,w)=>{v=IMG[v]||v||'';if(v.startsWith('photo-'))v='https://images.unsplash.com/'+v+'?w=1200&q=80';if(v.startsWith('img/'))v='/'+v;return v.startsWith('https://images.unsplash.com/')?v.replace(/w=\d+/,'w='+w):url(v)};
const big=v=>src0(v,1800);
const img=(k,w=800)=>{const s=src0(k,w);return s?`<img src="${esc(s)}" alt="" loading="lazy" onerror="this.remove()">`:''};
const demoNote=(n,t)=>C(n).some(x=>x.demo)?`<p class="note" style="margin-top:12px">${t}</p>`:'';
function copyTxt(t){const ok=()=>toast('Көшірілді');if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,()=>toast(t));else toast(t)}
const fmt=n=>(+n).toLocaleString('ru-RU')+' ₸';
const $=id=>document.getElementById(id);
const ul=(a,two)=>`<ul class="lst${two?' two':''}">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const SLOGAN=`<div class="slogan">Уақып – ұрпаққа аманат, ақыретке азық, <b>сарқылмас сауап!</b></div>`;

/* ---------- data ---------- */
const TYPES=C('directions').map(t=>[t.title,t.icon,t.text,t.kk||t.title]);
const PROJ=C('projects');
const MEDIA=C('posts');
/* себет пен өтінімде атау әрқашан қазақша сақталады, экранда - таңдалған тілде */
const NAMES=Object.fromEntries([...C('directions'),...PROJ].map(x=>[x.kk||x.title,x.title])),label=n=>NAMES[n]||n;
const KIND={news:{one:'Жаңалық',many:'Жаңалықтар',path:'/news/',text:'Қордың қызметіне қатысты соңғы жаңалықтар, өңірлік іс-шаралар және жаңа жобалар.'},
 article:{one:'Мақала',many:'Мақалалар',path:'/articles/',text:'Уақып ілімі, ислам өркениеті және қазақ даласындағы уақып тарихы туралы танымдық еңбектер.'},
 podcast:{one:'Видеоподкаст',many:'Бейнематериалдар мен подкаст',path:'/podcasts/',text:'Дін ғалымдарымен, кәсіпкерлермен және қоғам қайраткерлерімен сұхбаттар, танымдық бағдарламалар.'}};
const MSIDE=[['Барлық материалдар','/media/'],['Жаңалықтар','/news/'],['Мақалалар','/articles/'],['Бейнематериалдар мен подкаст','/podcasts/'],['Фото және бейнегалерея','/media/#b-gallery']];
const MON={kk:['қаңтар','ақпан','наурыз','сәуір','мамыр','маусым','шілде','тамыз','қыркүйек','қазан','қараша','желтоқсан'],ru:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],en:['January','February','March','April','May','June','July','August','September','October','November','December']}[LANG];
const dateKk=d=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(d||'');return m?`${+m[3]} ${MON[m[2]-1]} ${m[1]}`:esc(d||'')};
const REG=[['Астана қаласы',71.45,51.17],['Алматы қаласы',76.9,43.25],['Шымкент қаласы',69.6,42.32],['Абай облысы',80.23,50.41],['Ақмола облысы',69.39,53.28],['Ақтөбе облысы',57.17,50.28],['Алматы облысы',77.1,43.87],['Атырау облысы',51.92,47.1],['Батыс Қазақстан облысы',51.37,51.23],['Жамбыл облысы',71.37,42.9],['Жетісу облысы',78.37,45.02],['Қарағанды облысы',73.1,49.8],['Қостанай облысы',63.62,53.21],['Қызылорда облысы',65.5,44.85],['Маңғыстау облысы',51.2,43.65],['Павлодар облысы',76.95,52.29],['Солтүстік Қазақстан облысы',69.15,54.87],['Түркістан облысы',68.25,43.3],['Ұлытау облысы',67.71,47.8],['Шығыс Қазақстан облысы',82.61,49.95]];
const SLIDES=C('banners');
/* ---------- cart ---------- */
let cart=[];try{cart=JSON.parse(localStorage.getItem('waqf_cart'))||[]}catch(e){}
if(!Array.isArray(cart))cart=[];cart=cart.filter(c=>c&&c.name&&+c.amt>0);
function addCart(name,amt,quiet){amt=+amt;if(!amt||amt<100)return toast(T('Соманы енгізіңіз (кемінде 100 ₸)'));const ex=cart.find(c=>c.name==name&&PRICE[name]);if(ex){ex.qty++;ex.amt+=amt}else cart.push({name,amt,qty:1});renderCart();if(!quiet)toast(T('«{0}» себетке қосылды - {1}',label(name),fmt(amt)))}
function renderCart(){try{localStorage.setItem('waqf_cart',JSON.stringify(cart))}catch(e){}
 $('cartCount').textContent=cart.length;
 $('items').innerHTML=cart.length?cart.map((c,i)=>`<div class="item"><div><b>${esc(label(c.name))}${c.qty>1?' × '+c.qty:''}</b><small>${fmt(c.amt)}</small></div><button onclick="cart.splice(${i},1);renderCart()">✕</button></div>`).join(''):'<div class="empty">🧺<br>Себет бос</div>';
 $('total').textContent=fmt(cart.reduce((s,c)=>s+c.amt,0))}
function openCart(){$('drawer').classList.add('on');$('ov').classList.add('on')}
function closeCart(){$('drawer').classList.remove('on');$('ov').classList.remove('on')}
$('cartBtn').onclick=openCart;$('closeCart').onclick=closeCart;$('ov').onclick=closeCart;

/* ---------- home ---------- */
$('hero').innerHTML=SLIDES.map((s,i)=>`<div class="slide${i?'':' on'}${s.navy?' navy':''}"><div class="bg ph">${s.image?`<img class="hbg" src="${esc(big(s.image))}" alt=""${i?' loading="lazy"':' fetchpriority="high"'}>`:''}</div><div class="wrap"><span class="tag">${esc(s.tag)}</span><h1>${esc(s.title)}</h1><p>${esc(s.text)}</p><div class="ctas"><a href="/donate/" class="btn btn-gold">♥ Үлес қосу</a>${url(s.link)&&s.link_text?`<a href="${esc(url(s.link))}" class="btn btn-ghost">${esc(s.link_text)}</a>`:''}</div></div></div>`).join('')+
 `<div class="s-nav"><div class="s-dots">${SLIDES.map((_,i)=>`<i data-i="${i}"${i?'':' class="on"'}></i>`).join('')}</div><button id="sPrev">←</button><button id="sNext">→</button></div>`;
let si=0,st;function go(n){const sl=document.querySelectorAll('.slide'),d=document.querySelectorAll('.s-dots i');if(!sl.length)return;si=(n+sl.length)%sl.length;sl.forEach((s,i)=>s.classList.toggle('on',i==si));d.forEach((s,i)=>s.classList.toggle('on',i==si));clearInterval(st);if(sl.length>1)st=setInterval(()=>go(si+1),6000)}
$('sPrev').onclick=()=>go(si-1);$('sNext').onclick=()=>go(si+1);document.querySelector('.s-dots').onclick=e=>e.target.dataset.i&&go(+e.target.dataset.i);go(0);

$('qType').innerHTML=TYPES.map(t=>`<option value="${esc(t[3])}">${esc(t[0])}</option>`).join('');
const AMT=(v,d)=>{const a=String(v||'').split(',').map(x=>+x.replace(/\D/g,'')).filter(x=>x>=100).slice(0,6);return a.length?a:d},chips=a=>a.map((x,i)=>`<button type="button"${i==Math.min(1,a.length-1)?' class="on"':''}>${x.toLocaleString('ru-RU')}</button>`).join('');
{const a=AMT(S.amounts_quick,[2000,5000,10000,25000]);$('qChips').innerHTML=chips(a);$('qAmt').value=a[Math.min(1,a.length-1)]}
$('qChips').onclick=e=>{if(e.target.tagName!='BUTTON')return;[...$('qChips').children].forEach(b=>b.classList.toggle('on',b==e.target));$('qAmt').value=e.target.textContent.replace(/\s/g,'')};
function quickAdd(pay){addCart($('qType').value,$('qAmt').value,pay);if(pay&&cart.length)checkout()}


const PRICE=Object.fromEntries(PROJ.filter(p=>+p.price).map(p=>[p.kk||p.title,+p.price]));
const priceTag=p=>+p.price?`<div class="price"><span>${esc(p.price_note||'')}</span><b>${fmt(p.price)}</b></div>`:'';
const short=t=>{t=String(t||'');return t.includes('. ')?t.split('. ')[0]+'.':t};
const addBtn=(n,a,label,cls)=>`<button type="button" class="${cls}" data-add="${esc(n)}" data-amt="${+a||10000}">${label}</button>`;
const albBtn=p=>(p.gallery||[]).length>1?`<button class="alb-b" type="button" data-alb="${p.id}" aria-label="${esc(p.title)}: ${T('{0} фото',p.gallery.length)}">▦ ${T('{0} фото',p.gallery.length)}</button>`:'';
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a)return addCart(a.dataset.add,a.dataset.amt);const c=e.target.closest('[data-copy]');if(c)return copyTxt(c.dataset.copy);const g=e.target.closest('[data-alb]');if(g){const p=PROJ.find(x=>x.id==g.dataset.alb);if(p)album(p.title,p.gallery)}});
function album(title,a,start=0){if(!a.length)return;let k=0;const src=v=>esc(big(v));modal(`<h2>${esc(title)}</h2><div class="alb"><img id="albI" src="${src(a[start])}" alt="${esc(title)}">${a.length>1?'<button class="alb-n p" type="button" aria-label="Алдыңғы">←</button><button class="alb-n n" type="button" aria-label="Келесі">→</button>':''}</div>${a.length>1?`<div class="alb-t">${a.map((x,i)=>`<button type="button" data-i="${i}">${img(x,200)}</button>`).join('')}</div>`:''}`);
 const go=i=>{k=(i+a.length)%a.length;$('albI').src=big(a[k]);document.querySelectorAll('.alb-t button').forEach((b,j)=>b.classList.toggle('on',j==k))};go(start);
 if(a.length>1){document.querySelector('.alb-n.p').onclick=()=>go(k-1);document.querySelector('.alb-n.n').onclick=()=>go(k+1);
 document.querySelectorAll('.alb-t button').forEach(b=>b.onclick=()=>go(+b.dataset.i))}}
const projCard=(p,big)=>`<div class="camp${big?' big':''}"><div class="img ph">${img(p.cover,big?1200:700)}<span class="badge">${esc(p.category)}</span>${albBtn(p)}</div><div class="body"><h3>${esc(p.title)}</h3><p>${esc(short(p.text))}</p>${priceTag(p)}<div style="display:flex;gap:8px;flex-wrap:wrap"><a href="/projects/${esc(p.slug)}/" class="btn btn-line" style="padding:9px 16px">Толығырақ</a>${+p.price?addBtn(p.kk||p.title,p.price,'♥ Қолдау','btn btn-green pad'):''}</div></div></div>`;
$('homeCamps').innerHTML=PROJ.filter(p=>+p.home).sort((a,b)=>a.home-b.home).slice(0,5).map((p,i)=>projCard(p,i==0)).join('');



const newsCard=m=>`<a href="${KIND[m.type].path}${esc(m.slug)}/" class="news"><div class="img ph">${img(m.cover,600)}${m.type=='podcast'?'<span class="play">▶</span>':''}</div><div class="body"><span class="meta">${KIND[m.type].one}</span><h3>${esc(m.title)}</h3><small>${dateKk(m.date)}</small></div></a>`;
const byLabel=f=>f=='all'?MEDIA:MEDIA.filter(m=>KIND[m.type].one==f);
function renderNews(f){$('ngrid').innerHTML=byLabel(f).slice(0,4).map(newsCard).join('')}
$('ntabs').onclick=e=>{if(!e.target.dataset.f)return;[...$('ntabs').children].forEach(b=>b.classList.toggle('on',b==e.target));renderNews(e.target.dataset.f)};renderNews('all');

const ACC={KZT:S.iban||''};
function renderAcc(c){const cp=v=>`<button class="copy" data-copy="${esc(v)}">Көшіру</button>`;if(S.bank_demo){$('acc').innerHTML=`<div><span><small>Алушы</small>${esc(S.recipient)}</span></div><div><span><small>БСН · IBAN · Банк</small>⏳ Деректемелер жақында жарияланады</span></div>`;return}
 $('acc').innerHTML=`<div><span><small>Алушы</small>${esc(S.recipient)}</span></div><div><span><small>БСН</small>${esc(S.bin)}</span>${cp(S.bin)}</div><div><span><small>ЖСК / IBAN (KZT)</small>${esc(ACC[c])}</span>${cp(ACC[c].replace(/\s/g,''))}</div><div><span><small>Банк · БСК</small>${esc(S.bank)} · ${esc(S.bik)}</span>${cp(S.bik)}</div>${S.kbe?`<div><span><small>КБе</small>${esc(S.kbe)}</span>${cp(S.kbe)}</div>`:''}`}
renderAcc('KZT');
const SLOT=Object.fromEntries(C('images').map(x=>[x.key,x.image]));
document.querySelectorAll('[data-img]').forEach(el=>el.innerHTML=img(SLOT[el.dataset.img]||el.dataset.img,1000));

/* ---------- inner pages ---------- */
const help=`<div class="help"><b>Көмек керек пе?</b>Қор мамандары кеңес береді.<br><a href="tel:${TEL}" style="color:var(--g6);font-weight:800">☎ ${esc(S.phone)}</a></div>`;
const STEP=(arr)=>`<div class="steps" style="--cols:${Math.min(arr.length,arr.length==5?5:4)}">${arr.map(s=>`<div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>`;
const TEAM=C('team').map(t=>[t.name,t.role,t.photo||'',String(t.bio||'').split(/\n+/).filter(Boolean)]);
const ava=(x,cls='ava-i')=>x[2]?`<div class="${cls} has-ph"><img src="${x[2]}" alt="${esc(x[0])}"></div>`:`<div class="${cls}">${ini(x[0])}</div>`;
function personModal(i){const x=TEAM[i];modal(`<div class="pm">${ava(x,'ava-i pm-ph')}<div><span class="kicker" style="margin:0">Қор басшылығы</span><h2>${esc(x[0])}</h2><p class="sub" style="margin:0">${esc(x[1])}</p></div></div>
 <h3 style="margin:18px 0 8px;color:var(--g9)">Өмірбаяны</h3>${x[3].length?x[3].map(t=>`<p>${esc(t)}</p>`).join(''):'<p class="note">Өмірбаяны жақында толықтырылады.</p>'}`)}
const ini=n=>n.split(' ').map(w=>w[0]).join('');

const PAGES={
about:{t:'Қор туралы',p:'ҚМДБ «Уақып» корпоративтік қайырымдылық қоры – уақып мәдениетін жаңғыртып, тұрақты қайырымдылық жүйесін қалыптастырушы ұйым.',im:'mosque',side:['Қор туралы','Мақсатымыз','Қордың даму жолы','Басшылық және команда','Өңірлік өкілдіктер','Есептер'],html:()=>`
 <div class="blk"><h2>Қор туралы</h2><div class="wide-img ph">${img('mosque',1200)}</div>
 <p>Қазақстан мұсылмандары діни басқармасының «Уақып» корпоративтік қайырымдылық қоры – елімізде уақып мәдениетін жаңғырту, қайырымдылықтың тұрақты жүйесін қалыптастыру және қоғамның рухани, әлеуметтік, мәдени, ғылыми және білім беру салаларының дамуына қолдау көрсету бағытында қызмет атқаратын коммерциялық емес қайырымдылық ұйымы.</p>
 <p>Қор 2017 жылғы 1 шілдеде мемлекеттік тіркеуден өткен. 2021 жылдан бастап Қазақстан мұсылмандары діни басқармасының қарамағында қызмет атқарып келеді.</p>
 <p>Қордың жалғыз құрылтайшысы – «Қазақстан мұсылмандары діни басқармасы» республикалық ислам діни бірлестігі. Құрылтайшының уәкілетті органы – ҚМДБ Төрағасы, Бас мүфти.</p>
 <p>2022 жылғы 28 қаңтарда Қордың Қамқоршылық кеңесінің №1 хаттамалық шешімімен Жарғысы бекітіліп, 2022 жылғы 14 ақпанда мемлекеттік қайта тіркеуден өтті.</p>
 <p>Қор өз қызметін Қазақстан Республикасының Конституциясына, Азаматтық кодексіне, «Коммерциялық емес ұйымдар туралы», «Қайырымдылық туралы» заңдарына, өзге де нормативтік құқықтық актілерге және өзінің Жарғысына сәйкес жүзеге асырады.</p>
 <p>Қор дербес заңды тұлға болып табылады, өзінің жеке балансы, банктік шоттары және ресми мөрі бар. Қор қызметінен алынған кірістер құрылтайшы арасында бөлінбейді және жарғылық мақсаттарды жүзеге асыруға бағытталады.</p>
 <p>ҚМДБ Төрағасы, Бас мүфти Наурызбай қажы Тағанұлының бастамалары мен бағдарлық тапсырмалары аясында Қор елімізде тарихи уақып дәстүрін жаңғыртып, оны заманауи талаптарға сай дамыту бағытында жүйелі жұмыстар жүргізіп келеді.</p>
 <p>Бүгінде «Уақып» қоры Қазақстанның 20 өңірінде қызмет атқарып, уақып мүліктерін қалыптастыру, тұрақты табыс көздерін дамыту және ұлттық қайырымдылық мәдениетін өркендету бағытында жұмыс жүргізуде.</p>${SLOGAN}</div>
 <div class="blk"><h2>Мақсатымыз</h2>
 <p>Қордың басты мақсаты – халқымыздың ғасырлар бойы қалыптасқан уақып дәстүрін қайта жаңғырту, оның діни, тарихи және әлеуметтік маңызын қоғамға кеңінен таныту, тұрақты қайырымдылық мәдениетін қалыптастыру.</p>
 <p>Уақып институтын заман талабына сай дамыту арқылы қоғамның рухани, әлеуметтік, мәдени, ғылыми және білім беру салаларына қолдау көрсету, ұрпақ игілігіне қызмет ететін тұрақты табыс көздерін қалыптастыру көзделеді.</p>
 <div class="grid2" style="margin:20px 0"><div class="wide-img" style="height:240px;margin:0"><img src="/img/waqf-book.jpg" alt="«Уақып анықтамалығы» кітабы" width="1200" height="800" loading="lazy"></div><div><p>Қор уақыптың шариғи негіздерін, тарихи мұрасын және қазіргі қоғамдағы маңызын насихаттауға ерекше көңіл бөледі. Осы мақсатта <b>«Уақып анықтамалығы»</b> кітабы жарық көрді. Аталған еңбек уақыптың мәнін, түрлерін, шарттарын, шариғи үкімдерін, басқару тәртібін және тарихи тәжірибесін қамтиды.</p></div></div>
 <p>Сонымен қатар, кәсіпкерлер мен қоғам өкілдерін уақып ісіне тарту, қайырымдылық бастамаларын қолдау, халықаралық тәжірибені зерделеу және елімізде уақып институтының жүйелі дамуына ықпал ету – қордың негізгі мақсаттарының бірі.</p>
 <blockquote class="hadith" style="margin-bottom:0">Қордың түпкі мұраты – бүгінгі жасалған игіліктің келешек ұрпаққа қызмет етуін қамтамасыз ету.</blockquote></div>
 <div class="blk"><h2>Қордың даму жолы</h2><div class="tl">${C('timeline').map(x=>`<div><b>${T('{0} жыл – {1}',esc(x.year),esc(x.title))}</b><p style="margin-top:4px">${esc(x.text).replace(/\n/g,'<br>')}</p></div>`).join('')}</div></div>
 <div class="blk" id="b-team"><h2>Қор басшылығы және командасы</h2><p>Суретті басып, өмірбаянымен танысыңыз.</p><div class="people">${TEAM.map((x,i)=>`<button class="person" onclick="personModal(${i})">${ava(x)}<b>${esc(x[0])}</b><small>${esc(x[1])}</small><span class="more">Өмірбаяны →</span></button>`).join('')}</div></div>
 <div class="blk" id="b-reps"><h2>Өңірлік өкілдіктер</h2><p>Қор Қазақстанның 20 өңірінде қызмет атқарады. Өңірлік өкілдер уақып пен «Уақыпнама» бойынша кеңес беріп, өтінім қабылдайды.</p>${repsHtml()}<p class="note" style="margin-top:12px">Орталық кеңсе: <a href="tel:${TEL}">${esc(S.phone)}</a></p></div>
 <div class="blk" id="b-reports"><h2>Есептер</h2><p>Жылдық есептер, қорға уақып етілген мүліктер және жобалардың қорытындысы.</p>
 <h3 style="margin:18px 0 10px">Жылдық есептер</h3><div class="grid2">${C('reports').map(y=>`<div class="rep"><span class="pdf">PDF</span><div><b>${esc(y.title)}</b><br><small>PDF · жүктеп алу</small></div>${url(y.file)?`<a class="btn btn-line" href="${esc(url(y.file))}" target="_blank" rel="noopener" aria-label="${T('{0}: жүктеп алу',esc(y.title))}">↓</a>`:`<button class="btn btn-line" data-soon="report">↓</button>`}</div>`).join('')}</div>
 <h3 style="margin:22px 0 10px">Жобалар қорытындысы</h3><div class="grid3"><div class="mini"><h3 style="font-size:2rem;color:var(--g6)">${esc(S.stat_projects)}</h3><p>уақып жобасы</p></div><div class="mini"><h3 style="font-size:2rem;color:var(--g6)">${esc(S.stat_nama)}</h3><p>«Уақыпнама» серіктес кәсіпорны</p></div><div class="mini"><h3 style="font-size:2rem;color:var(--g6)">${esc(S.stat_regions)}</h3><p>өңірде қызмет</p></div></div>
 <p style="margin-top:16px"><a href="/waqf/#b-assets" class="btn btn-line">Уақып етілген мүліктер →</a></p></div>`},

waqf:{t:'Уақып',p:'Уақып дегеніміз не, оның түрлері, қандай мүлікті уақып етуге болады және оны рәсімдеу жолы.',im:'quran',side:['Уақып дегеніміз не?','Уақыптың түрлері','Қандай мүлікті уақып етуге болады?','Уақыпты рәсімдеу жолы','Уақып етілген мүліктер','Өтінім беру'],html:()=>`
 <div class="blk"><h2>Уақып дегеніміз не?</h2><figure class="plq-fig"><img src="/img/waqf-plaque.jpg" alt="«Уақып» тақтайшасы" width="600" height="814" loading="lazy"><figcaption>Уақып жасаушыға табысталатын «Уақып» тақтайшасы</figcaption></figure>
 <p><b>Уақып</b> (арабша: <span style="font-family:serif;font-size:1.15rem;color:var(--gold)">وقف</span>) – сөздік мағынада «тоқтату», «ұстап қалу», «бекіту» деген ұғымдарды білдіреді. Шариғатта уақып деп Алла Тағаланың разылығы үшін мүліктің негізгі болмысын сақтай отырып, оның пайдасын қайырымдылық мақсаттарға арнауды айтады.</p>
 <p>Уақып – жария садақаның (садақа жария) бір түрі. Оның басты ерекшелігі – уақып етілген мүліктің пайдасы ұзақ уақыт бойы қоғам игілігіне қызмет етіп, сауабы жалғасып отырады.</p>
 <blockquote class="hadith">Пайғамбарымыз (с.ғ.с.): «Адам дүниеден өткенде үш нәрседен басқа амалдары тоқтайды: жария садақа, пайдасы тиетін білім және оған дұға ететін ізгі ұрпақ», – деген.<small>(Муслим, 1631)</small></blockquote>
 <p>Уақыпқа жер телімі, тұрғын үй, сауда нысаны, ғимарат, кітап, көлік, қаржы және шариғат талаптарына сай өзге де мүліктер арналуы мүмкін. Олардың өзінен немесе түсетін табысынан мешіттерді, медреселерді, білім беру мекемелерін, әлеуметтік және қайырымдылық жобаларын қолдауға болады.</p>
 <p>Ислам өркениетінің тарихында уақып институты ерекше орын алған. Ғасырлар бойы уақып қаражаты есебінен мешіттер, медреселер, кітапханалар, ауруханалар, көпірлер, құдықтар мен жолаушыларға арналған керуен-сарайлар салынған. Бұл дәстүр қазақ даласында да кеңінен көрініс тапқан.</p>
 <p>Уақыптың бір реттік садақадан басты айырмашылығы – оның игілігінің жалғасуында. Мәселен, қайырымдылыққа арнап берілген сауда нысанының негізгі мүлкі сақталып, одан түсетін жалдау ақысы білім беру мен әлеуметтік жобаларға тұрақты түрде жұмсалуы мүмкін.</p>
 <p>Осылайша, уақып – бүгінгі игілікті келешек ұрпаққа жеткізетін, қоғамның тұрақты дамуына ықпал ететін қайырымдылық институты.</p>${SLOGAN}</div>
 <div class="blk"><h2>Уақыптың түрлері</h2><p>Уақып өзінің арналу мақсатына, пайдалану бағытына және пайдасын көруші тұлғаларға қарай үш негізгі түрге бөлінеді.</p>
 <div class="sep"></div><div class="type-h"><span class="n">1</span><h3>Діни уақып</h3><span class="ar">الوقف الديني</span></div>
 <p>Діни уақып – ислам дінінің қажеттіліктерін қамтамасыз етуге, құлшылық орындарын дамытуға және діни білім беруге арналған уақып түрі. Діни уақыпқа мыналар жатады:</p>
 ${ul(['Мешіттер мен намазханалар','Медреселер мен діни оқу орындары','Құран Кәрім және діни әдебиеттер','Діни кітапханалар','Дін қызметкерлеріне арналған қызметтік баспаналар','Діни мекемелерді қамтамасыз етуге арналған табыс көздері'],1)}
 <div class="ex">кәсіпкер сауда нысанын уақып етіп, одан түсетін жалдау ақысын мешіттің қажеттіліктеріне немесе медресе шәкірттерінің білім алуына арнай алады.</div>
 <p>Діни уақыптың негізгі мақсаты – діннің өркендеуіне, діни білімнің таралуына және құлшылық орындарының тұрақты қызмет атқаруына жағдай жасау.</p>
 <div class="sep"></div><div class="type-h"><span class="n">2</span><h3>Қайырымдылық уақыбы</h3><span class="ar">الوقف الخيري</span></div>
 <p>Қайырымдылық уақыбы – жалпы қоғамның игілігіне, халықтың әлеуметтік жағдайын жақсартуға және қоғамдық қажеттіліктерді қамтамасыз етуге арналған уақып түрі. Қайырымдылық уақыбына мыналар жатады:</p>
 ${ul(['Мектептер мен балабақшалар','Ауруханалар мен медициналық орталықтар','Жетімдер мен мұқтаж отбасыларға арналған баспаналар','Құдықтар мен ауызсу көздері','Қоғамдық кітапханалар','Көпірлер мен қоғамдық инфрақұрылым нысандары','Әлеуметтік жобаларды қаржыландыруға арналған кәсіптік нысандар'],1)}
 <div class="ex">азамат тұрғын үйді уақып етіп, одан түсетін жалдау ақысын мұқтаж отбасыларға көмек көрсетуге немесе студенттерге шәкіртақы тағайындауға бағыттай алады.</div>
 <p>Қайырымдылық уақыбы қоғамдағы әлеуметтік мәселелерді шешуге, халықтың тұрмыс сапасын жақсартуға және тұрақты қайырымдылық жүйесін қалыптастыруға ықпал етеді.</p>
 <div class="sep"></div><div class="type-h"><span class="n">3</span><h3>Отбасылық уақып</h3><span class="ar">الوقف الأهلي أو الذري</span></div>
 <p>Отбасылық немесе ұрпаққа арналған уақып – белгілі бір мүліктің пайдасын уақып жасаушының отбасы мүшелеріне, балаларына, немерелеріне және кейінгі ұрпақтарына арнау арқылы жүзеге асырылатын уақып түрі.</p>
 <p>Мұндай уақыптың ерекшелігі – мүліктің негізгі болмысы сақталып, оның пайдасы уақып жасаушы белгілеген шарттарға сәйкес отбасы мүшелерінің қажеттіліктеріне жұмсалады. Отбасылық уақыптың негізгі бағыттары:</p>
 ${ul(['Ұрпақтың материалдық жағдайын қамтамасыз ету','Балалар мен немерелердің білім алуына қолдау көрсету','Отбасы мүшелерінің әлеуметтік қажеттіліктерін өтеу','Мүліктің сақталуын және оның игілігінің ұрпақтан ұрпаққа жалғасуын қамтамасыз ету'])}
 <div class="ex">азамат өзіне тиесілі сауда нысанын уақып етіп, одан түсетін табысты балалары мен кейінгі ұрпақтарының білім алуына арнай алады. Белгіленген ұрпақтар аяқталған жағдайда, уақыптың пайдасы тиісті шарттарға сәйкес жалпы қайырымдылық мақсаттарына бағытталады.</div>
 <p>Отбасылық уақып ислам тарихында отбасының әл-ауқатын сақтау, ұрпақтың болашағын қамтамасыз ету және мүлікті ұзақ мерзімді игілікке айналдыру құралы ретінде қолданылған.</p>
 <blockquote class="hadith" style="margin-bottom:0">Уақыптың аталған түрлерінің ортақ негізі – мүлікті сақтай отырып, оның пайдасын ізгі мақсаттарға бағыттау.</blockquote></div>
 <div class="blk"><h2>Қандай мүлікті уақып етуге болады?</h2>
 <p>Шариғат талаптарына сәйкес, адамның заңды меншігіндегі, пайдалануға жарамды және пайдасы жалғасатын мүліктерді уақып етуге болады. Уақып етілетін мүлік өзінің сипатына қарай бірнеше санатқа бөлінеді.</p>
 <div class="grid3" style="margin:20px 0">
  <div class="mini"><div class="ic">🏠</div><h3>1. Жылжымайтын мүлік</h3><p style="margin-bottom:8px">Ұзақ мерзім пайдалануға және тұрақты табыс алуға мүмкіндік беретін мүліктер:</p>${ul(['Жер телімдері','Тұрғын үйлер мен пәтерлер','Сауда орындары мен дүкендер','Кеңселер мен коммерциялық ғимараттар','Ауыл шаруашылығы нысандары','Өндірістік ғимараттар','Мешіттер, медреселер және оқу орындары'])}<p>Тікелей қоғамдық қажеттіліктерге пайдаланылуы немесе одан түсетін табыс қайырымдылық мақсаттарына бағытталуы мүмкін.</p></div>
  <div class="mini"><div class="ic">🚗</div><h3>2. Жылжымалы мүлік</h3><p style="margin-bottom:8px">Негізгі болмысын сақтай отырып, белгілі бір мерзім ішінде пайдалануға болатын мүліктер:</p>${ul(['Автокөліктер мен арнайы техникалар','Құран Кәрім және кітаптар','Медициналық құрал-жабдықтар','Оқу құралдары мен компьютерлік техникалар','Өндірістік және ауыл шаруашылығы жабдықтары','Жиһаздар мен тұрмыстық жабдықтар'])}<p>Білім беру, діни, әлеуметтік және өзге де қоғамдық қажеттіліктерді қамтамасыз ету мақсатында уақып етіледі.</p></div>
  <div class="mini"><div class="ic">💰</div><h3>3. Ақшалай уақып</h3><p style="margin-bottom:8px">Негізгі қаражатты сақтай отырып, оны шариғат талаптарына сай табыс әкелетін жобаларға орналастыру және алынған табысты қайырымдылық мақсаттарына бағыттау.</p><p style="margin-bottom:8px">Ұлттық және шетел валютасындағы қаражат, шариғат талаптарына сай акциялар, кәсіпорындардағы үлестер және өзге де қаржылық активтер уақып нысаны бола алады.</p><p><b>Басты ерекшелігі</b> – кез келген азаматтың қаржылық мүмкіндігіне қарай тұрақты қайырымдылық ісіне қатыса алуы.</p></div>
 </div>
 <h3>Уақып етілетін мүлікке қойылатын негізгі талаптар</h3>
 ${ul(['Мүлік уақып жасаушының заңды меншігінде болуы','Мүліктің нақты әрі белгілі болуы','Мүлікті пайдалануға шариғат тұрғысынан рұқсат етілуі','Мүліктің пайдасы ізгі мақсаттарға бағытталуы','Уақыпты рәсімдеу Қазақстан Республикасының қолданыстағы заңнамасына сәйкес жүргізілуі'])}
 <blockquote class="hadith" style="margin-bottom:0">Уақыптың құндылығы мүліктің бағасымен ғана өлшенбейді. Оның қоғамға тигізетін пайдасы мен игілігінің жалғасуы маңызды.</blockquote></div>
 <div class="blk"><h2>Уақыпты рәсімдеу жолы</h2>
 <p>Уақыпты рәсімдеу шариғат талаптарына және Қазақстан Республикасының қолданыстағы заңнамасына сәйкес жүргізіледі. Қор уақып жасаушыға мүлікті рәсімдеуден бастап, оның мақсатты пайдаланылуына дейін қажетті қолдау көрсетеді.</p>
 ${STEP([['Өтінім беру','Уақып жасағысы келетін жеке немесе заңды тұлға қордың ресми сайты, байланыс орталығы немесе өңірлік өкілі арқылы өтінім береді. Өтінімде уақып етілетін мүлік туралы бастапқы мәліметтер мен оның қандай мақсатқа арналатыны көрсетіледі.'],['Кеңес алу','Қор мамандары уақыптың шариғи шарттары, құқықтық негіздері, мүлікті рәсімдеу және пайдалану тәртібі бойынша кеңес береді. Уақып жасаушымен бірлесіп мүліктің арналу мақсаты, пайдалану бағыты және басқару шарттары айқындалады.'],['Құжаттарды рәсімдеу','Мүліктің құқықтық құжаттары тексеріліп, тиісті келісімшарттар мен қабылдау-тапсыру актілері рәсімделеді. Қажет болған жағдайда нотариаттық куәландыру және мемлекеттік тіркеу жүргізіледі. Қабылданған мүлік қордың есебіне енгізіледі.'],['Есептілік және бақылау','Мүліктің сақталуы, мақсатты пайдаланылуы және одан түсетін табыстың белгіленген бағыттарға жұмсалуы қадағаланады. Қор мүліктердің есебін жүргізіп, тиісті есептілікті ұсынады.']])}
 <blockquote class="hadith">Уақып жасаушының белгілеген шарттарын сақтау, мүлікті тиімді басқару және оның игілігін жалғастыру – қордың негізгі жауапкершілігі.</blockquote>
 <a href="/waqf/#b-apply" class="btn btn-gold">Өтінім беру →</a></div>
 <div class="blk" id="b-assets"><h2>Уақып етілген мүліктер</h2><p>Қорға уақып етілген жылжымалы және жылжымайтын мүліктер. Әр мүліктің пайдасы уақып жасаушының белгілеген мақсатына жұмсалады.</p>
 <div class="assets">${ASSETS.map(a=>`<div class="asset"><div class="img ph">${img(a[4],500)}</div><div class="t"><b style="display:flex;justify-content:space-between;gap:8px"><span>${esc(a[0])}</span><span style="color:var(--g6);white-space:nowrap">${a[5]?fmt(a[5]):''}</span></b>${esc(T(a[1]))} · ${esc(a[2])}<br><span class="tg">${esc(a[3])}</span></div></div>`).join('')}</div>
 ${demoNote('assets','Тізім үлгі ретінде толтырылған.')}</div>
 <div class="blk" id="b-apply"><h2>Өтінім беру</h2><p>Мүлкіңізді уақып еткіңіз келсе, анкетаны толтырыңыз. Қор мамандары сізбен хабарласып, кеңес береді.</p>
 <form class="form" id="fWaqf"><div class="row"><label class="f">Аты-жөніңіз *<input name="Аты-жөні" required></label><label class="f">Телефон нөміріңіз *<input name="Телефон" type="tel" required placeholder="+7 (___) ___-__-__"></label></div>
 <div class="row"><label class="f">Уақып етілетін мүлік *<select name="Мүлік түрі" required><option value="">Таңдаңыз</option><option>Жер телімі</option><option>Тұрғын үй / пәтер</option><option>Сауда нысаны / дүкен</option><option>Кеңсе / коммерциялық ғимарат</option><option>Автокөлік / техника</option><option>Ақшалай уақып</option><option>Басқа</option></select></label><label class="f">Көлемі, кв.м<input name="Көлемі (кв.м)" type="number" min="0" placeholder="мысалы, 85"></label></div>
 <label class="f">Қай қаладан / өңірден *<select name="Қала" required><option value="">Таңдаңыз</option>${REG.map(r=>`<option>${r[0]}</option>`).join('')}</select></label>
 <label class="f">Мүлік туралы қысқаша<textarea name="Сипаттамасы" placeholder="Мекенжайы, жағдайы, қандай мақсатқа арнағыңыз келеді"></textarea></label>
 <button class="btn btn-gold" style="justify-self:start">Өтінім жіберу →</button></form></div>`,
 after(){bindForm('fWaqf','Уақып өтінімі')}},

waqfnama:{t:'Уақыпнама',p:'Адал кәсіп – тұрақты игіліктің бастауы',im:'waqfnama',side:['Уақыпнама дегеніміз не?','Жобаның мақсаты','Уақыпнама тақтайшасы','Уақыпнама алғандар','Қатысу шарттары','Қаражат аудару тәртібі','Қалай қосылуға болады?'],html:()=>`
 <div class="blk"><h2>Уақыпнама дегеніміз не?</h2><div class="wide-img ph">${img('biz',1200)}</div>
 <p>«Уақыпнама» – Қазақстан мұсылмандары діни басқармасының «Уақып» корпоративтік қайырымдылық қорының кәсіпкерлер арасында уақып мәдениетін қалыптастыруға және тұрақты қайырымдылық жүйесін дамытуға бағытталған арнайы жобасы.</p>
 <p>Жобаның негізгі мәні – кәсіпкердің өз кәсібінен түсетін таза табысының белгілі бір үлесін немесе өзара келісілген тұрақты қаражат мөлшерін ай сайын қайырымдылық мақсатында қорға аударуы.</p>
 <p>«Уақыпнама» жобасы адал кәсіп пен қайырымдылықты ұштастырып, кәсіпкерлердің қоғам алдындағы әлеуметтік жауапкершілігін арттыруға, ел игілігіне арналған ұзақ мерзімді жобалардың жүзеге асуына мүмкіндік береді.</p></div>
 <div class="blk"><h2>Жобаның мақсаты</h2>${ul(['Кәсіпкерлер арасында уақып мәдениетін кеңінен қалыптастыру','Адал кәсіп пен жомарттық құндылықтарын дәріптеу','Тұрақты қайырымдылық жүйесін дамыту','Діни, әлеуметтік, рухани-ағартушылық және білім беру жобаларын қолдау','Қоғам игілігіне қызмет ететін жауапты кәсіпкерлер қауымдастығын қалыптастыру'])}</div>
 <div class="blk"><h2>Уақыпнама тақтайшасы</h2><div class="plaque">
  <img class="plq-img" src="/img/waqfnama-plaque.jpg" alt="«Уақыпнама» тақтайшасы" width="600" height="832" loading="lazy">
  <div><p>«Уақыпнама» тақтайшасы – адал кәсіпті, жомарттықты және әлеуметтік жауапкершілікті айшықтайтын мәртебелі белгі.</p><p>Арнайы тақтайша «Уақыпнама» жобасына қосылып, қормен келісімшарт жасасқан кәсіпкерлерге табысталады.</p><p>Кәсіпкерлік нысанның көрнекті жеріне орналастырылған «Уақыпнама» тақтайшасы сол кәсіп иесінің тұрақты қайырымдылыққа үлес қосып, қоғамның дамуына атсалысып отырғанын білдіреді.</p><p>Қор «Уақыпнама» тақтайшасын кәсіпкерлер арасында бедел мен абыройдың, адалдық пен жомарттықтың нышанына айналдыруды көздейді.</p></div></div>
  <div class="sep"></div><h3>Тақтайшаның қолданылу мерзімі</h3><p>«Уақыпнама» тақтайшасы мерзімсіз негізде табысталады.</p><p>Алайда кәсіпкер келісімшарт бойынша қаражат аударуды тоқтатқан, келісімшарт талаптарын бұзған немесе кәсіпкерлік қызметі шариғат талаптарына қайшы келген жағдайда, қор «Уақыпнама» тақтайшасын кері қайтарып алады.</p><p style="margin:0">Бұл талаптар «Уақыпнама» жобасының беделін, құндылығын және оған деген қоғамдық сенімді сақтау мақсатында белгіленеді.</p></div>
 <div class="blk" id="b-nama"><h2>Уақыпнама алғандар</h2><p>«Уақыпнама» тақтайшасы табысталған кәсіпорындар. Логотипті басып, кәсіпорын туралы мәліметті көріңіз.</p>
 <div class="logos">${NAMA.map((b,i)=>`<button class="logo-b" onclick="bizModal(${i})">${bizLogo(b)}<span>${esc(b[0])}</span></button>`).join('')}</div>
 ${demoNote('nama','Тізім үлгі ретінде толтырылған.')}</div>
 <div class="blk"><h2>Уақыпнамаға қатысу шарттары</h2>${ul(['Шариғат талаптарына сай адал кәсіппен айналысу','Қайырымдылыққа аударылатын қаражат мөлшерін ерікті түрде белгілеу','«Уақып» қорымен ресми келісімшарт жасасу','Келісілген қаражатты ай сайын тұрақты түрде аудару','Жобаға қатысу барысында адал кәсіп қағидаттарын сақтау'])}</div>
 <div class="blk"><h2>Қаражат аудару тәртібі</h2><p>Кәсіпкер қайырымдылыққа бөлінетін қаражат мөлшерін өзінің қаржылық мүмкіндігіне қарай дербес белгілейді. Қаражат екі тәсілдің бірі бойынша аударылады:</p>
 <div class="grid2" style="margin:16px 0"><div class="mini"><div class="ic">％</div><h3>Пайыздық үлес</h3><p>Кәсіптен түсетін таза табыстың белгілі бір пайызы.</p></div><div class="mini"><div class="ic">📅</div><h3>Тұрақты сома</h3><p>Ай сайын аударылатын келісілген тұрақты қаражат мөлшері.</p></div></div>
 <p>Қаражат ай сайын аударылады. Кәсіпкер өз қалауымен қосымша немесе жиірек төлем жасай алады.</p><p style="margin:0">Кәсіпкердің сұранысы бойынша аударылған қаражаттың пайдаланылуы туралы тиісті есеп ұсынылады.</p></div>
 <div class="blk"><h2>Уақыпнамаға қалай қосылуға болады?</h2>
 ${STEP([['Өтінім беру','Қордың ресми сайты, байланыс орталығы немесе өңірлік өкілі арқылы өтінім қалдыру.'],['Кеңес алу','Қор мамандарымен кездесіп, жобаның шарттарымен танысу және қайырымдылық мөлшерін белгілеу.'],['Келісімшарт жасасу','Кәсіпкер мен қор арасында ресми келісімшарт рәсімдеу.'],['Тақтайшаны алу','Жобаға ресми түрде қосылып, арнайы «Уақыпнама» тақтайшасын қабылдау.'],['Тұрақты қайырымдылық','Келісілген қаражатты ай сайын қорға аударып, уақып жобаларының жүзеге асуына үлес қосу.']])}
 <div class="sep"></div><h2 style="font-size:1.4rem">Өтінім қалдыру</h2>
 <form class="form" id="fNama"><div class="row"><input name="Аты-жөні" required placeholder="Аты-жөніңіз *"><input name="Кәсіпорын" required placeholder="Кәсіпорын атауы *"></div><div class="row"><input name="Телефон" required type="tel" placeholder="Телефон / WhatsApp *"><select name="Өңір" required><option value="">Өңір *</option>${REG.map(r=>`<option>${r[0]}</option>`).join('')}</select></div><input name="Кәсіп түрі" required placeholder="Кәсіп түрі (немен айналысасыз?) *"><select name="Аудару тәсілі"><option value="">Аудару тәсілі</option><option>Таза табыстың пайызы</option><option>Ай сайынғы тұрақты сома</option></select><label class="chk"><input type="checkbox" name="Халал" value="Иә" required><span>Кәсібім шариғат талаптарына сай <b>халал</b> екенін растаймын *</span></label><textarea name="Қосымша" placeholder="Қосымша ақпарат"></textarea><button class="btn btn-gold" style="justify-self:start">Өтінім жіберу →</button></form></div>
 <div class="blk"><h2>Кәсібіңізден қалған игілік ұрпаққа жалғассын</h2><p>«Уақыпнама» – кәсіпкердің жомарттығын тұрақты игілікке айналдыратын, адал кәсіптің қоғамдық маңызын арттыратын бастама.</p><div class="slogan">Уақыпнама – жомарттықтың мәртебесі, <b>адал кәсіптің айшықты белгісі.</b></div></div>`,
 after(){bindForm('fNama','Уақыпнама өтінімі')}},

projects:{t:'Біздің жобалар',p:'Уақып институтын заманауи бағытта дамыту, тұрақты табыс көздерін қалыптастыру және қоғамның рухани, әлеуметтік, білім беру қажеттіліктерін қамтамасыз ету.',im:'namaz2',side:['Барлық жобалар','Кәсіптік уақып','Рухани-ағартушылық','Әлеуметтік','Білім беру','Өңірлер бойынша есеп'],html:()=>`
 <div class="blk"><p style="margin-bottom:20px">ҚМДБ «Уақып» корпоративтік қайырымдылық қоры уақып институтын заманауи бағытта дамыту, тұрақты табыс көздерін қалыптастыру және қоғамның рухани, әлеуметтік, білім беру қажеттіліктерін қамтамасыз ету мақсатында бірқатар жобаларды жүзеге асыруда.</p>
 <div class="tabs" id="ptabs" style="margin-bottom:22px">${['Барлығы','Кәсіптік уақып','Рухани-ағартушылық','Әлеуметтік','Білім беру','Кәсіпкерлерге'].map((c,i)=>`<button class="tab${i?'':' on'}" data-f="${i?c:'all'}">${c}</button>`).join('')}</div>
 <div class="grid3" id="pgrid"></div></div>
 <div class="blk" id="b-prep"><h2>Өңірлер бойынша есеп</h2><p>Жобалар аясында өңірлерге жеткізілген көмек. Басты беттегі картадағы мәліметтер осы есептен алынады.</p>
 <div style="overflow-x:auto"><table class="table"><tr><th>Өңір</th><th>Жоба</th><th style="text-align:right">Саны</th></tr>${PREP.map(x=>`<tr><td>${esc(x[0])}</td><td>${esc(x[1])}</td><td style="text-align:right;white-space:nowrap"><b>${x[2]}</b> ${esc(x[3])}</td></tr>`).join('')}</table></div>
 ${demoNote('prep','Есеп үлгі ретінде толтырылған.')}</div>`,
 after(){const r=f=>{$('pgrid').innerHTML=PROJ.filter(p=>f=='all'||p.category==f).map(p=>`<div class="pcard"><div class="img ph">${img(p.cover,600)}<span class="badge">${esc(p.category)}</span>${albBtn(p)}</div><div class="body"><h3><a href="/projects/${esc(p.slug)}/">${esc(p.title)}</a></h3><p>${esc(p.text)}</p>${priceTag(p)}<div class="pc-b"><a class="btn btn-line" href="/projects/${esc(p.slug)}/">Толығырақ</a>${addBtn(p.kk||p.title,p.price||10000,'♥ Қолдау көрсету','btn btn-green')}</div></div></div>`).join('')};r('all');
  $('ptabs').onclick=e=>{if(!e.target.dataset.f)return;[...$('ptabs').children].forEach(b=>b.classList.toggle('on',b==e.target));r(e.target.dataset.f)};
  $('side').onclick=e=>{const a=e.target.closest('[data-s]');if(!a)return;e.preventDefault();const k=+a.dataset.s;[...$('side').querySelectorAll('[data-s]')].forEach(x=>x.classList.toggle('on',x==a));
   if(k<5)$('ptabs').children[k].click();const b=k<5?$('ptabs'):$('b-prep');window.scrollTo({top:b.getBoundingClientRect().top+scrollY-110,behavior:'smooth'})}}},

media:{t:'Медиа',p:'ҚМДБ «Уақып» корпоративтік қайырымдылық қорының ақпараттық кеңістігіне қош келдіңіз!',im:'mic',side:MSIDE,html:()=>`
 <div class="blk"><p>Бұл бөлімде қордың қызметі, жүзеге асырылып жатқан жобалары, өңірлердегі уақып жұмыстары, халықаралық кездесулер мен маңызды іс-шаралар туралы ақпараттар тұрақты жарияланады.</p><p>Сонымен қатар, уақыптың шариғи негіздері, тарихи мұрасы мен қоғамдағы маңызы туралы діни-танымдық мақалалар, сұхбаттар, бейнеподкасттар және арнайы медиаматериалдар ұсынылады.</p>
 <div class="grid2" style="margin-top:18px">
  <div class="mini mcat"><div class="ic">📰</div><div><h3>Жаңалықтар</h3><p>Қордың қызметіне қатысты соңғы жаңалықтар, өңірлік іс-шаралар, уақып етілген мүліктер, Уақыпнама табыстау рәсімдері және жаңа жобалар туралы ақпараттар.</p></div></div>
  <div class="mini mcat"><div class="ic">📜</div><div><h3>Мақалалар</h3><p>Уақып ілімі, ислам өркениеті, қазақ даласындағы уақып тарихы, қайырымдылық мәдениеті және рухани құндылықтар туралы танымдық еңбектер.</p></div></div>
  <div class="mini mcat"><div class="ic">🎙</div><div><h3>Бейнематериалдар мен подкаст</h3><p>Дін ғалымдарымен, кәсіпкерлермен және қоғам қайраткерлерімен сұхбаттар, арнайы бейнерепортаждар, уағыздар мен танымдық бағдарламалар.</p></div></div>
  <div class="mini mcat"><div class="ic">📷</div><div><h3>Фото және бейнегалерея</h3><p>Қордың республикалық және халықаралық іс-шараларынан, форумдарынан, кездесулерінен және жүзеге асырылған жобаларынан көріністер.</p></div></div>
 </div></div>
 <div class="blk"><h2>Соңғы материалдар</h2><div class="tabs" id="mtabs" style="margin-bottom:18px"><button class="tab on" data-f="all">Барлығы</button><button class="tab" data-f="Жаңалық">Жаңалықтар</button><button class="tab" data-f="Мақала">Мақалалар</button><button class="tab" data-f="Видеоподкаст">Бейне / подкаст</button></div><div class="grid3" id="mgrid"></div></div>
 <div class="blk"><h2>Фото және бейнегалерея</h2><div class="gal">${C('gallery').map((g,i)=>`<button type="button" class="ph" data-g="${i}" aria-label="${esc(g.caption||T('Фото {0}',i+1))}">${img(g.image,600)}${g.video?'<span class="play">▶</span>':''}</button>`).join('')}</div></div>
 <div class="blk"><h2>Әлеуметтік желілер</h2><p>Бізбен бірге уақып мәдениетінің дамуына үлес қосыңыз!</p><div class="socials">${SOC.map(x=>`<a href="${esc(x[2])}" target="_blank" rel="noopener">${x[0]}</a>`).join('')||'<span class="muted">Сілтемелер жақында қосылады.</span>'}</div></div>`,
 after(){const r=f=>$('mgrid').innerHTML=byLabel(f).slice(0,9).map(newsCard).join('');r('all');
  $('mtabs').onclick=e=>{if(!e.target.dataset.f)return;[...$('mtabs').children].forEach(b=>b.classList.toggle('on',b==e.target));r(e.target.dataset.f)};
  document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const G=C('gallery'),g=G[+b.dataset.g];if(g.video)return modal(`<h2>${esc(g.caption||'Бейне')}</h2>${embed(g.video)}`);const im=G.filter(x=>!x.video);album(T('Фотогалерея'),im.map(x=>x.image),im.indexOf(g))})}},

contacts:{after(){bindForm('fMsg','Байланыс хаты')},t:'Байланыс',p:'Орталық кеңсенің мекенжайы, телефон, WhatsApp және өңірлік өкілдердің байланыс деректері.',im:'city',side:['Орталық кеңсе','Өңірлік өкілдер','Хат жазу'],html:()=>`
 <div class="blk"><h2>ҚМДБ «Уақып» корпоративтік қайырымдылық қоры</h2><p class="muted">Орталық кеңсе</p><div class="grid2"><div class="mini"><div class="ic">📍</div><h3>Мекенжай</h3><p>${esc(S.address)}</p></div><div class="mini"><div class="ic">☎</div><h3>Телефон</h3><p><a href="tel:${TEL}" style="color:var(--g7);font-weight:700">${esc(S.phone)}</a></p></div><div class="mini"><div class="ic">💬</div><h3>WhatsApp</h3><p><a href="https://wa.me/${WA}" target="_blank" rel="noopener" style="color:var(--g7);font-weight:700">${esc(S.whatsapp)}</a></p></div><div class="mini"><div class="ic">✉</div><h3>Электрондық пошта</h3><p><a href="mailto:${esc(S.email)}" style="color:var(--g7);font-weight:700">${esc(S.email)}</a></p></div></div><div class="wide-img ph" style="margin-top:20px">${img(SLOT.city||'city',1200)}</div></div>
 <div class="blk"><h2>Өңірлік өкілдер</h2>${repsHtml()}</div>
 <div class="blk"><h2>Хат жазу</h2><form class="form" id="fMsg"><div class="row"><input name="Аты-жөні" required placeholder="Аты-жөніңіз"><input name="Телефон" required type="tel" placeholder="Телефон"></div><textarea name="Хабарлама" required placeholder="Хабарламаңыз"></textarea><button class="btn btn-gold" style="justify-self:start">Жіберу →</button></form></div>`},

donate:{t:'Садақа беру',p:'Садақаның бағытын таңдап, Kaspi немесе банк арқылы аударыңыз.',im:'hands',side:['Садақа беру','Деректемелер'],html:()=>QP.has('o')||QP.has('m')?`<div class="blk" id="payv"><p>Жүктелуде…</p></div><div hidden id="acc2"></div><div hidden id="dChips"></div>`:`
 <div id="lastO"></div><div class="dpage"><div class="blk" style="margin:0">
  <span class="lbl">1. Бағытты таңдаңыз</span><div class="dirs">${TYPES.map((t,i)=>`<label><input type="radio" name="dd" value="${esc(t[3])}"${i?'':' checked'}><span><i>${esc(t[1])}</i>${esc(t[0])}</span></label>`).join('')}</div>
  <span class="lbl">2. Соманы көрсетіңіз</span><div class="chips" id="dChips">${chips(AMT(S.amounts_donate,[1000,5000,10000,50000]))}</div>
  <div class="add" style="margin-top:10px"><input type="number" id="dAmt" value="${(a=>a[Math.min(1,a.length-1)])(AMT(S.amounts_donate,[1000,5000,10000,50000]))}"><span>₸</span></div>
  <div style="display:flex;gap:10px;margin-top:24px;flex-wrap:wrap"><button class="btn btn-line" onclick="addCart(document.querySelector('[name=dd]:checked').value,$('dAmt').value)">🧺 Себетке қосу</button><button class="btn btn-gold" onclick="addCart(document.querySelector('[name=dd]:checked').value,$('dAmt').value,1);if(cart.length)checkout()">♥ Садақа беру</button></div>
  <div class="mline"><span>🔔 Садақаны ай сайын бергіңіз келе ме?</span><button type="button" class="btn btn-line" onclick="monthly()">Ай сайынғы садақа</button></div>
 </div><div class="blk" style="margin:0"><h2>Ресми деректемелер</h2><div class="acc" id="acc2"></div></div></div>`,
 after(){if(QP.has('o'))return setTimeout(orderPage);if(QP.has('m'))return setTimeout(subPage);let lo;try{lo=JSON.parse(localStorage.getItem('waqf_order'))}catch(e){}if(lo&&/^[\w-]{22}$/.test(lo.token))$('lastO').innerHTML=`<a class="lasto" href="${PRE}/donate/?o=${lo.token}">${T('Соңғы тапсырысыңыз: №{0}',+lo.no)}</a>`;$('acc2').innerHTML=(KASPI?`<a class="btn btn-kaspi" href="${esc(KASPI)}" target="_blank" rel="noopener">Kaspi арқылы төлеу</a>`:'')+$('acc').innerHTML;$('dChips').onclick=e=>{if(e.target.tagName!='BUTTON')return;[...$('dChips').children].forEach(b=>b.classList.toggle('on',b==e.target));$('dAmt').value=e.target.textContent.replace(/\s/g,'')}}},
};

/* ---------- жарияланымдар мен жобалардың жеке беттері ---------- */
const embed=v=>{v=String(v||'');const y=/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/.exec(v);
 if(y)return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${y[1]}" title="Бейне" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
 return url(v)?`<p><a class="btn btn-green" href="${esc(url(v))}" target="_blank" rel="noopener">▶ Бейнені көру</a></p>`:''};
const pics=a=>(a||[]).length?`<div class="gal gal-p">${a.map((u,i)=>`<button type="button" class="ph" data-pic="${i}" aria-label="${T('Фото {0}',i+1)}">${img(u,700)}</button>`).join('')}</div>`:'';
const bindPics=(a,t)=>{document.querySelectorAll('[data-pic]').forEach(b=>b.onclick=()=>album(t,a,+b.dataset.pic))};
const shareBtn='<button type="button" class="btn btn-line" id="share">🔗 Сілтемемен бөлісу</button>';
const bindShare=t=>{const b=$('share');if(b)b.onclick=()=>{const u=location.origin+location.pathname;if(navigator.share)navigator.share({title:t,url:u}).catch(()=>{});else copyTxt(u)}};
function postPage(m){const k=KIND[m.type];return {t:m.title,p:T(k.one)+(m.date?' · '+dateKk(m.date):''),im:m.cover,side:MSIDE,on:k.many,crumb:`<a href="/media/">Медиа</a> / <a href="${k.path}">${k.many}</a>`,html:()=>`
 <article class="blk article"><span class="kicker">${T(k.one)}${m.date?' · '+dateKk(m.date):''}</span><h2>${esc(m.title)}</h2>${m.video?embed(m.video):m.cover?`<div class="cover ph">${img(m.cover,1400)}</div>`:''}
 ${m.excerpt?`<p class="lead">${esc(m.excerpt)}</p>`:''}<div class="rich">${m.body||''}</div>${pics(m.gallery)}
 <div style="display:flex;gap:10px;margin-top:24px;flex-wrap:wrap"><a href="${k.path}" class="btn btn-line">← ${T(k.many)}</a>${shareBtn}<a href="/donate/" class="btn btn-gold">♥ Үлес қосу</a></div></article>
 <div class="blk"><h2>Басқа материалдар</h2><div class="grid3">${MEDIA.filter(x=>x.id!=m.id).slice(0,3).map(newsCard).join('')}</div></div>`,after(){bindPics(m.gallery||[],m.title);bindShare(m.title)}}}
function projPage(p){return {t:p.title,p:p.category,im:p.cover,side:PROJ.map(x=>[x.title,'/projects/'+x.slug+'/']),on:p.title,crumb:`<a href="/projects/">Біздің жобалар</a> / ${esc(p.title)}`,html:()=>`
 <article class="blk article"><span class="kicker">${esc(p.category)}</span><h2>${esc(p.title)}</h2><div class="cover ph">${img(p.cover,1400)}</div>
 <p class="lead">${esc(p.text)}</p><div class="rich">${p.body||''}</div>${pics(p.gallery)}${priceTag(p)}
 <div style="display:flex;gap:10px;margin-top:24px;flex-wrap:wrap"><a href="/projects/" class="btn btn-line">← Барлық жобалар</a>${shareBtn}${addBtn(p.kk||p.title,p.price||10000,'♥ Қолдау көрсету','btn btn-gold')}</div></article>`,after(){bindPics(p.gallery||[],p.title);bindShare(p.title)}}}
const PG=Object.fromEntries(C('pages').map(x=>[x.key,x]));
for(const k in PAGES){const x=PG[k];if(x)Object.assign(PAGES[k],{t:x.title||PAGES[k].t,p:x.subtitle||PAGES[k].p,im:x.image||PAGES[k].im})}
function listPage(type){const k=KIND[type],x=PG[k.path.replace(/\//g,'')]||{},all=MEDIA.filter(m=>m.type==type);let n=12;return {t:x.title||k.many,p:x.subtitle||k.text,im:x.image||'mic',side:MSIDE,on:k.many,crumb:`<a href="/media/">Медиа</a> / ${T(k.many)}`,html:()=>`<div class="blk"><div class="grid3" id="lgrid"></div><p style="text-align:center;margin-top:22px"><button class="btn btn-line" id="lmore">Тағы көрсету</button></p></div>`,
 after(){const r=()=>{$('lgrid').innerHTML=all.slice(0,n).map(newsCard).join('')||'<p class="muted">Әзірге материал жоқ.</p>';$('lmore').style.display=all.length>n?'':'none'};$('lmore').onclick=()=>{n+=12;r()};r()}}}
const IDS={about:{1:'b-goal',2:'b-path'},waqf:{1:'b-types',2:'b-what',3:'b-how'},waqfnama:{2:'b-plaque',4:'b-terms',6:'b-join'},media:{2:'b-gallery'}};
const TXT=Object.fromEntries(C('texts').map(t=>[t.key,t.html]));
function renderInner(P,active,key){
 $('pbBg').innerHTML=img(P.im,1800);$('pbTitle').textContent=P.t;$('pbText').textContent=P.p;
 $('pbCrumbs').innerHTML=`<a href="/">Басты бет</a> / ${P.crumb||esc(T(P.t))}`;
 $('side').innerHTML=`<h4>${PAGES[active].t}</h4>`+P.side.map((s,i)=>Array.isArray(s)?`<a href="${esc(s[1])}"${s[0]==P.on?' class="on"':''}>${esc(s[0])}</a>`:`<a href="#" data-s="${i}"${i?'':' class="on"'}>${esc(s)}</a>`).join('')+help;
 $('content').innerHTML=P.html();
 const blks=[...$('content').children];
 if(key)blks.forEach((b,i)=>{if(TXT[key+':'+i])b.innerHTML=TXT[key+':'+i];if(IDS[key]&&IDS[key][i])b.id=IDS[key][i]});
 $('side').onclick=e=>{const a=e.target.closest('[data-s]');if(!a)return;e.preventDefault();[...$('side').querySelectorAll('[data-s]')].forEach(x=>x.classList.toggle('on',x==a));const b=blks[Math.min(+a.dataset.s,blks.length-1)];if(b)window.scrollTo({top:b.getBoundingClientRect().top+scrollY-110,behavior:'smooth'})};
 P.after&&P.after();
}

/* ---------- беттер ---------- */
const HCAT={kasiptik:1,ruhani:2,aleumettik:3,bilim:4};
function jump(){const h=location.hash.slice(1);if(!h)return;if(R.page=='projects'&&HCAT[h]){const b=$('ptabs').children[HCAT[h]];if(b)b.click();return}const el=$(h);if(el)el.scrollIntoView()}
const R=D.route||{page:'home'};
function render(){let act=R.page,pg='inner';
 document.querySelectorAll('[data-txt]').forEach(e=>{const h=TXT[e.dataset.txt];if(h)e.innerHTML=h});
 if(R.page=='post'&&R.item){renderInner(postPage(R.item),'media');act='media'}
 else if(R.page=='project'&&R.item){renderInner(projPage(R.item),'projects');act='projects'}
 else if(KIND[R.page]){renderInner(listPage(R.page),'media');act='media'}
 else if(R.page=='404'){renderInner({t:'Бет табылмады',p:'Сілтеме ескірген немесе бет жойылған болуы мүмкін.',im:'city',side:MSIDE,html:()=>'<div class="blk"><h2>404</h2><p>Іздеген бетіңіз табылмады.</p><a href="/" class="btn btn-green">Басты бетке өту →</a></div>'},'media');act=''}
 else if(PAGES[R.page])renderInner(PAGES[R.page],R.page,R.page);
 else pg='home';
 $('p-home').classList.toggle('on',pg=='home');$('p-inner').classList.toggle('on',pg=='inner');$('p-inner').classList.toggle('single',!!R.item);
 document.querySelectorAll('.menu>li>a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==PRE+'/'+act+'/'));
 if(location.hash){setTimeout(jump,60);addEventListener('load',()=>setTimeout(jump,60))}}
addEventListener('hashchange',()=>{$('menu').classList.remove('open');jump()});
$('burger').onclick=()=>$('menu').classList.toggle('open');

const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const n=+e.target.dataset.c;let s=0;const t=setInterval(()=>{s+=Math.ceil(n/50);if(s>=n){s=n;clearInterval(t)}e.target.textContent=s.toLocaleString('ru-RU')+(n>=100?'+':'')},25);io.unobserve(e.target)}),{threshold:.5});
document.querySelectorAll('[data-c]').forEach(el=>{const v=+S['stat_'+el.dataset.stat];if(v)el.dataset.c=v;io.observe(el)});
if(+S.stat_since)$('since').textContent=S.stat_since;
if(url(S.kaspi_link)){const k=$('kaspiGo');k.href=url(S.kaspi_link);k.hidden=false}
$('soc').innerHTML=SOC.map(x=>`<a href="${esc(x[2])}" target="_blank" rel="noopener" aria-label="${x[0]}">${x[1]}</a>`).join('');

let tt;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2400);return false}
renderCart();
/* ---------- қосымша: өкілдер, мүліктер, анкеталар, төлем, еске салғыш ---------- */
/* скачивание файлов в браузере; заявки и админка - на этапе бэкенда */
const BROWSER_DL={save({filename,data}){const blob=data instanceof Blob?data:new Blob([data],{type:'text/calendar;charset=utf-8'});const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);return Promise.resolve()}};
const cuse=n=>Promise.resolve(n==='downloads'?BROWSER_DL:null);
const FUND_EMAIL=S.email||'waqf@muftyat.kz';
/* ISLAM QUIZ сілтемелері: нақты сілтемелер келгенде осы жерге қойылады */
const QUIZ_LINKS={gp:url(S.quiz_gp),as:url(S.quiz_as)};
document.querySelectorAll('.store').forEach(a=>{const u=QUIZ_LINKS[a.dataset.store];if(u)a.href=u;else a.onclick=e=>{e.preventDefault();soon('quiz')}});
const ASSETS=C('assets').map(a=>[a.title,a.region,a.size,a.kind,a.photo,a.price]);
/* Уақыпнама алғандар: [кәсіп атауы, басшысы, кәсіп түрі, өңір, мекенжай, түс, логотип] */
const NAMA=C('nama').map(b=>[b.title,b.head||'',b.kind||'',b.region||'',b.address||'',/^#[0-9a-f]{6}$/i.test(b.color)?b.color:'#0f6150',b.logo||'']);
/* Жобалар есебі: [өңір, жоба, саны, бірлігі] */
const PREP=C('prep').map(p=>[p.region,p.project,+p.count||0,p.unit||'']);
const bizLogo=(b,sz=64)=>{if(b[6])return `<img src="${esc(b[6])}" alt="" style="width:${sz}px;height:${sz}px;object-fit:contain;border-radius:12px">`;const ini=b[0].replace(/[«»]/g,'').split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();return `<svg viewBox="0 0 64 64" width="${sz}" height="${sz}" aria-hidden="true"><rect x="2" y="2" width="60" height="60" rx="16" fill="${b[5]}"/><rect x="8" y="8" width="48" height="48" rx="11" fill="none" stroke="#e2c47e" stroke-width="1.5" opacity=".8"/><text x="32" y="40" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="22" fill="#fff">${esc(ini)}</text></svg>`};
function bizModal(i){const b=NAMA[i];modal(`<div class="biz-m">${bizLogo(b,110)}<div><span class="kicker" style="margin:0">Уақыпнама серіктесі</span><h2>${esc(b[0])}</h2><p class="sub" style="margin:0">${esc(b[2])}</p></div></div>
 <div class="sum"><div><span>Кәсіп атауы</span><b>${esc(b[0])}</b></div><div><span>Басшысы</span><b>${esc(b[1])}</b></div><div><span>Кәсіп түрі</span><b>${esc(b[2])}</b></div><div><span>Өңір</span><b>${esc(b[3])}</b></div><div><span>Мекенжайы</span><b>${(LANG=='en'?[b[4],T(b[3].replace(' қаласы',''))]:[T(b[3].replace(' қаласы','')),b[4]]).filter(Boolean).map(esc).join(', ')}</b></div><div><span>Мәртебесі</span><b>✓ «Уақыпнама» тақтайшасы берілген</b></div></div>`)}
function regionStats(r){
 const out=[];const a=ASSETS.filter(x=>x[1]==r).length,n=NAMA.filter(x=>x[3]==r).length;
 if(a)out.push([a,'уақып мүлкі']);if(n)out.push([n,'уақыпнама']);
 const u={};PREP.filter(x=>x[0]==r).forEach(x=>u[x[3]]=(u[x[3]]||0)+x[2]);Object.entries(u).forEach(([k,v])=>out.push([v,k]));return out}
/* Карта */
const KZ=[[46.5,48.5],[47.1,49.2],[46.9,49.9],[47.6,50.4],[48.7,50.6],[48.6,51.0],[50.0,51.4],[50.8,51.7],[52.3,51.8],[53.4,51.5],[54.5,51.0],[55.7,50.6],[56.8,51.1],[58.4,51.1],[59.6,50.6],[60.9,50.8],[61.5,51.3],[60.2,51.9],[61.0,52.4],[60.8,52.8],[61.7,53.0],[61.0,53.6],[61.4,54.0],[62.6,54.1],[65.2,54.4],[66.0,54.7],[68.2,54.9],[69.2,55.4],[70.8,55.3],[71.2,54.6],[71.0,54.1],[72.2,54.3],[73.5,54.0],[73.2,53.6],[74.4,53.5],[76.3,54.2],[76.9,53.8],[77.9,53.3],[78.8,52.3],[80.0,50.9],[81.5,50.8],[83.4,51.0],[84.4,50.3],[85.0,50.0],[86.2,49.5],[87.3,49.2],[86.8,48.8],[85.7,48.5],[85.5,47.1],[83.1,47.2],[82.3,45.5],[79.9,44.9],[80.8,43.2],[80.2,42.0],[79.2,42.8],[77.2,42.9],[75.6,42.8],[74.2,43.3],[73.5,42.5],[71.8,42.8],[70.9,42.3],[69.1,41.4],[68.6,40.6],[68.0,41.0],[66.6,41.2],[66.5,42.0],[66.0,42.9],[64.5,43.6],[62.0,43.5],[61.0,44.4],[58.6,45.6],[56.0,45.0],[56.0,41.3],[55.4,41.3],[54.2,42.2],[52.9,42.1],[52.5,41.8],[52.6,42.7],[51.3,43.2],[50.8,44.3],[50.3,44.6],[51.3,45.3],[53.0,45.3],[53.1,46.6],[51.2,47.1],[49.2,46.4],[48.5,47.4],[47.3,47.7]];
const PX=(lo,la)=>[20+(lo-46.5)*23.4,20+(55.5-la)*35];
const pt=a=>a.map(([lo,la])=>PX(lo,la).map(v=>v.toFixed(1)).join(',')).join(' ');
const SHORT=r=>r.replace(' қаласы','').replace(' облысы','').replace('Солтүстік Қазақстан','СҚО').replace('Шығыс Қазақстан','ШҚО').replace('Батыс Қазақстан','БҚО');
function drawMap(){
 const sv=$('kzsvg');if(!sv)return;
 const lake=(lo,la,rx,ry,rot)=>{const [x,y]=PX(lo,la);return `<ellipse class="lake" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})"/>`};
 sv.innerHTML=`<polygon class="land" points="${pt(KZ)}"/>${lake(60.5,45.6,22,30,-10)}${lake(76,46.4,70,7,-12)}${lake(81.5,46.2,22,6,-30)}`+
  REG.map((r,i)=>{const [x,y]=PX(r[1],r[2]);const lab=['Алматы облысы','Жетісу облысы'].includes(r[0])?'':`<text x="${x+11}" y="${y+4}">${esc(T(SHORT(r[0])))}</text>`;
   return `<g class="pin" data-i="${i}" tabindex="0" role="button" aria-label="${esc(r[0])}"><circle class="o" cx="${x}" cy="${y}" r="12"/><circle class="i" cx="${x}" cy="${y}" r="6.5"/>${lab}<title>${esc(r[0])}</title></g>`}).join('');
 $('rlist').innerHTML=REG.map((r,i)=>`<button data-i="${i}">${esc(r[0])}</button>`).join('');
 const pick=e=>{const g=e.target.closest('[data-i]');if(g)showRegion(+g.dataset.i);else if(e.currentTarget==sv)$('kpop').classList.remove('on')};
 sv.onclick=pick;$('rlist').onclick=pick;sv.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();pick(e)}}}
function showRegion(i){
 const r=REG[i],st=regionStats(r[0]),pop=$('kpop');
 document.querySelectorAll('.kz .pin').forEach(g=>g.classList.toggle('on',+g.dataset.i==i));
 document.querySelectorAll('#rlist button').forEach(b=>b.classList.toggle('on',+b.dataset.i==i));
 pop.innerHTML=`<button class="x" aria-label="Жабу" onclick="this.parentNode.classList.remove('on')">×</button><h4>${esc(r[0])}</h4>`+(st.length?`<ul>${st.map(s=>`<li><span>${esc(s[1])}</span><b>${s[0]}</b></li>`).join('')}</ul>`:'<p class="note">Әзірге есеп жоқ</p>');
 const [x,y]=PX(r[1],r[2]);if(x>500){pop.style.left='auto';pop.style.right=(100-x/10+2.5)+'%'}else{pop.style.right='auto';pop.style.left=(x/10+2.5)+'%'}pop.style.top=Math.min(Math.max(y/5.6-18,2),48)+'%';pop.classList.add('on')}
drawMap();
const repsHtml=()=>`<div class="reps">${C('reps').map(r=>`<div class="rep-c"><div class="ph">${r.photo?img(r.photo,300):'👤'}</div><span class="rg">${esc(r.region)}</span>${r.demo?'<small class="muted">⏳ Өкіл байланысы жақында қосылады</small>':`<b>${esc(r.name)}</b><a href="tel:${telOf(r.phone)}">${esc(r.phone)}</a>`}</div>`).join('')}</div>`;

/* әзірге дайын емес мүмкіндіктер: түсінікті хабарлама */
const SOON={
 privacy:['Құпиялылық саясаты','Құжат дайындалуда және жақында осы жерде жарияланады.'],terms:['Пайдалану шарттары','Құжат дайындалуда және жақында осы жерде жарияланады.'],
 report:['Жылдық есеп','Есеп файлы дайындалуда және жақында осы жерде жарияланады.'],quiz:['Islam Quiz','Қосымшаны жүктеу сілтемесі жақында қосылады.']};
const soon=k=>modal(`<div class="ok"><div class="big">⏳</div><h2>${SOON[k][0]}</h2><p class="sub">${SOON[k][1]}</p><button type="button" class="btn btn-green" onclick="closeModal()">Түсінікті</button></div>`);
document.addEventListener('click',e=>{const b=e.target.closest('[data-soon]');if(b)soon(b.dataset.soon)});

/* modal */
function modal(html){$('mbody').innerHTML=html;$('mov').classList.add('on');$('mov').scrollTop=0}
function closeModal(){$('mov').classList.remove('on')}
$('mx').onclick=closeModal;$('mov').onclick=e=>{if(e.target.id=='mov')closeModal()};
addEventListener('keydown',e=>{if(e.key=='Escape'){closeModal();closeCart()}});

/* өтінімдер қордың базасына сақталады */
async function saveReq(kind,data){
 try{const r=await fetch('/api/request',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kind,data,page:location.pathname})});return r.ok}catch(e){return false}}
const mailLink=(kind,data)=>`mailto:${FUND_EMAIL}?subject=${encodeURIComponent(kind+' - сайттан')}&body=${encodeURIComponent(Object.entries(data).map(([k,v])=>k+': '+v).join('\n'))}`;
function formData(f){const d={};new FormData(f).forEach((v,k)=>{if(String(v).trim())d[k]=String(v).trim()});return d}
async function submitted(kind,data){
 const saved=await saveReq(kind,data);
 modal(`<div class="ok"><div class="big">✅</div><h2>Рақмет! Өтінім қабылданды</h2><p class="sub">${saved?'Өтінім қорға жетті. Қор мамандары жақын арада хабарласады.':'Өтінімді қорға жеткізу үшін төмендегі батырма арқылы поштамен жіберіңіз.'}</p>
  <div class="sum" style="text-align:left">${Object.entries(data).map(([k,v])=>`<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
  ${saved?'':`<a class="btn btn-green" href="${esc(mailLink(kind,data))}">✉ Поштамен жіберу</a>`}
  <span class="mail">Қордың поштасы: <b>${FUND_EMAIL}</b></span></div>`)}
function bindForm(id,kind){const f=$(id);if(!f)return;f.onsubmit=e=>{e.preventDefault();const d=formData(f);f.reset();submitted(kind,d)}}

/* себет → тапсырыс анкетасы → төлем */
const cities=()=>REG.map(r=>`<option>${r[0]}</option>`).join('');
const API=async(p,d)=>{try{const r=await fetch('/api/'+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...d,lang:LANG})});const j=await r.json().catch(()=>({}));return r.ok?j:{error:j.error||'net'}}catch(e){return{error:'net'}}};
const PERR=e=>toast(T({phone:'Телефон нөмірін толық жазыңыз',amount:'Соманы енгізіңіз (кемінде 100 ₸)',items:'Себеттегі сомаларды тексеріңіз',limit:'Тым көп өтінім. Кейінірек қайталаңыз.'}[e]||'Байланыс болмады. Қайталап көріңіз.'));
const sumBox=(a,tot)=>`<div class="sum">${a.map(c=>`<div><span>${esc(label(c.name))}${c.qty>1?' × '+c.qty:''}</span><b>${fmt(c.amt)}</b></div>`).join('')}<div class="tt"><span>${LANG=='kk'?'Барлығы':T('Жиыны')}</span><span>${fmt(tot)}</span></div></div>`;
function checkout(){
 if(!cart.length)return toast('Себет бос');
 closeCart();const tot=cart.reduce((s,c)=>s+c.amt,0);const hasQ=cart.some(c=>c.name.includes('Құран'));
 modal(`<h2>Тапсырысты рәсімдеу</h2><p class="sub">Садақаңыз қай мешітке, қай қалаға жеткізілетінін көрсетіңіз.</p>
 ${sumBox(cart,tot)}
 <form class="form" id="fOrder">
  <label class="f">Аты-жөніңіз *<input name="Аты-жөні" required autocomplete="name"></label>
  <label class="f">Телефон нөміріңіз *<input name="Телефон" type="tel" required autocomplete="tel" placeholder="+7 (___) ___-__-__"></label>
  <div class="row"><label class="f">Қала / өңір *<select name="Қала" required><option value="">Таңдаңыз</option>${cities()}</select></label>
  <label class="f">Мешіт атауы${hasQ?' *':''}<input name="Мешіт" ${hasQ?'required':''} placeholder="мысалы, «Нұр» мешіті"></label></div>
  <button class="btn btn-gold">${T('Төлемге өту · {0}',fmt(tot))}</button>
  <p class="note">Келесі бетте төлем тәсілін таңдайсыз: Kaspi немесе банк аударымы.</p></form>`);
 $('fOrder').onsubmit=async e=>{e.preventDefault();const f=e.target,d=formData(f),b=f.querySelector('.btn');b.disabled=true;
  const r=await API('order',{name:d['Аты-жөні'],phone:d['Телефон'],city:d['Қала'],mosque:d['Мешіт'],items:cart});b.disabled=false;
  if(r.error)return PERR(r.error);cart=[];renderCart();openOrder(r)}}
function openOrder(r){try{localStorage.setItem('waqf_order',JSON.stringify({token:r.token,no:r.no}))}catch(e){}location.href=PRE+'/donate/?o='+r.token}

/* төлем беті: /donate/?o=<тапсырыс>, ай сайынғы садақа: /donate/?m=<еске салғыш> */
const KASPI=url(S.kaspi_link),QP=new URLSearchParams(location.search);
const cpBtn=v=>`<button type="button" class="copy" data-copy="${esc(v)}">Көшіру</button>`;
function payBox(o){const qr=SLOT.kaspi_qr||'/img/kaspi-qr.png';
 return `<div class="ptabs" role="group"><button type="button" class="on" data-pt="kaspi">Kaspi</button><button type="button" data-pt="bank">Банк аударымы</button></div>
 <div class="acc"><div><span><small>Төлем сомасы</small>${fmt(o.total)}</span>${cpBtn(String(o.total))}</div><div><span><small>Тапсырыс нөмірі</small>№${o.no}</span>${cpBtn('№'+o.no)}</div></div>
 <div class="pt" data-p="kaspi"><div class="pk">${KASPI?`<a class="btn btn-kaspi" href="${esc(KASPI)}" target="_blank" rel="noopener">Kaspi арқылы төлеу</a>`:''}<div class="qr"><img src="${esc(qr)}" alt="Kaspi QR"></div></div>
  <p class="note">Соманы Kaspi қосымшасында өзіңіз енгізесіз. Түсініктеме өрісі болса, тапсырыс нөмірін жазыңыз.</p></div>
 <div class="pt" data-p="bank" hidden><div class="acc">${$('acc').innerHTML}</div><p class="note">Төлем мақсатында тапсырыс нөмірін көрсетіңіз.</p></div>`}
async function orderPage(){const box=$('payv'),o=await API('order/get',{token:QP.get('o')});
 if(o.error){box.innerHTML=`<h2>${o.error=='token'?'Тапсырыс табылмады':'Байланыс болмады. Қайталап көріңіз.'}</h2><p><a class="btn btn-line" href="/donate/">Садақа беру</a></p>`;return}
 const n=o.items.filter(c=>c.name.includes('Құран')).reduce((s,c)=>s+(c.qty||1),0),done=o.status=='paid';
 const head={new:['Төлем тәсілін таңдаңыз',''],claimed:['Рақмет! Төлем тексерілуде','Қор мамандары түсімді тексеріп, тапсырысты растайды. Мәртебе осы бетте көрінеді.'],paid:['Алла қабыл етсін!','Садақаңыз қорға түсті.'],cancelled:['Тапсырыс тоқтатылды','Сұрағыңыз болса, қорға хабарласыңыз.']}[o.status];
 box.innerHTML=`<div class="ohead"><small>${T('Тапсырыс №{0}',o.no)}</small><h2>${head[0]}</h2>${head[1]?`<p>${head[1]}</p>`:''}</div>
 <div class="ogrid"><div>${o.status=='new'?payBox(o)+`<button type="button" class="btn btn-line" id="paidBtn">Мен төледім</button>`:done&&n?`<img class="cert-img" id="certImg" alt="Құран уақып сертификаты"><div class="cert-btns"><button class="btn btn-gold" id="certBtn">⬇ Сертификатты жүктеу (PDF)</button><button class="btn btn-line" id="certJpg">⬇ Сурет (JPG)</button></div><span class="mail" id="certMsg"></span>`:o.status=='cancelled'?help:`<div class="osoft">${o.status=='claimed'?'🤲':'✅'}</div>`}</div>
 <div>${sumBox(o.items,o.total)}${n&&!done&&o.status!='cancelled'?'<p class="note">📜 Құран уақып сертификаты төлем расталғаннан кейін осы бетте ашылады.</p>':''}${done||o.status=='cancelled'?'':`<p class="note">Бұл беттің сілтемесін сақтап қойыңыз.</p><button type="button" class="btn btn-line" data-copy="${esc(location.origin+PRE+'/donate/?o='+o.token)}">Сілтемені көшіру</button>`}</div></div>`;
 if(o.status=='new')$('paidBtn').onclick=async e=>{e.target.disabled=true;const m=box.querySelector('.ptabs .on').dataset.pt,r=await API('order/claim',{token:o.token,method:m});if(r.error){e.target.disabled=false;return PERR(r.error)}orderPage();box.scrollIntoView({block:'center'})};
 if(done&&n){const t=new Date(o.paid_at);window._cert={name:o.name,city:o.city||'',mosque:o.mosque||'',n,date:t.toLocaleDateString('ru-RU'),time:t.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})};window._certC=null;$('certBtn').onclick=certPdf;$('certJpg').onclick=certJpg;certCanvas().then(c=>{$('certImg').src=c.toDataURL('image/jpeg',.85)}).catch(()=>{})}
 if(o.status=='claimed')document.addEventListener('visibilitychange',()=>{if(!document.hidden)orderPage()},{once:true})}
async function subPage(){const box=$('payv'),token=QP.get('m'),s=await API('sub/get',{token});
 if(s.error||!s.active){box.innerHTML=`<h2>${s.error&&s.error!='token'?'Байланыс болмады. Қайталап көріңіз.':'Еске салғыш тоқтатылған'}</h2><p><a class="btn btn-line" href="/donate/">Садақа беру</a></p>`;return}
 box.innerHTML=`<div class="ohead"><small>Ай сайынғы садақа</small><h2>${fmt(s.amount)}</h2><p>${esc(label(s.direction))}. ${T('Еске салу күні: әр айдың {0}-і.',s.day)}</p></div>
 <div class="cert-btns" style="justify-content:flex-start"><button type="button" class="btn btn-gold" id="mPay">Осы айдың садақасын төлеу</button><button type="button" class="btn btn-line" id="mStop">Еске салғышты тоқтату</button></div>`;
 $('mPay').onclick=async e=>{e.target.disabled=true;const r=await API('sub/order',{token});if(r.error){e.target.disabled=false;return PERR(r.error)}openOrder(r)};
 $('mStop').onclick=async()=>{if(!confirm(T('Ай сайынғы еске салғышты тоқтату керек пе?')))return;const r=await API('sub/stop',{token});if(r.error)return PERR(r.error);subPage()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pt]');if(!b)return;const w=$('payv');w.querySelectorAll('[data-pt]').forEach(x=>x.classList.toggle('on',x==b));w.querySelectorAll('.pt').forEach(x=>x.hidden=x.dataset.p!=b.dataset.pt)});

/* PDF сертификат: canvas → jsPDF */
function loadJsPDF(){return window.jspdf?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)})}
function locCity(c){c=(c||'').trim();if(!c)return'';if(/қаласы$/i.test(c))return c.replace(/қаласы$/i,'қаласындағы');if(/облысы$/i.test(c))return c.replace(/облысы$/i,'облысындағы');return c+' қаласындағы'}
function locMosque(m){m=(m||'').replace(/[«»"“”]/g,'').trim();if(!m)return'';if(/мешіті$/i.test(m))return m.replace(/мешіті$/i,'мешітіне');if(/мешіт$/i.test(m))return m+'іне';return m+' мешітіне'}
function certText(d){return [`${d.n} дана Құран Кәрім`,locCity(d.city),locMosque(d.mosque),'уақып етілді'].filter(Boolean).join(' ')}
function loadImg(src){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})}
async function certCanvas(){
 if(window._certC)return window._certC;const d=window._cert;
 await Promise.all(['500 34px MAlt','700 60px COswald','600 50px CLora'].map(f=>document.fonts.load(f,'Қазақ әғқңөұүһі 0123').catch(()=>0)));
 const bg=await loadImg('/img/quran-cert.jpg');const c=document.createElement('canvas');c.width=2000;c.height=1414;const x=c.getContext('2d');
 x.drawImage(bg,0,0,2000,1414);
 // Аты-жөні («АТЫ ЖӨНІ ЖАЗЫЛСЫН» орны, ортасы x=1000, негізі y=673)
 const fit=(t,w,fs,min,ff,wt='')=>{x.font=`${wt} ${fs}px ${ff}`;while(x.measureText(t).width>w&&fs>min){fs--;x.font=`${wt} ${fs}px ${ff}`}return fs};
 x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle='#2393a8';x.strokeStyle='#2393a8';x.lineJoin='round';
 const nm=(d.name||'').trim().toUpperCase();
 if(nm){const t='“'+nm+'”';fit(t,1060,92,50,'COswald, Oswald, Impact, sans-serif','700');x.fillText(t,1000,673)}
 // Не уақып етілді (2 жолға дейін, ортасы x=1000)
 x.lang='bg';c.setAttribute('lang','bg');
 const t=certText(d),ff="CLora, Lora, serif";let fs=fit(t,1000,50,50,ff,'600');
 const draw=(s,y)=>{x.fillText(s,1000,y)};
 if(x.measureText(t).width<=1000)draw(t,792);
 else{const w=t.split(' ');let best=1,bd=1e9;for(let i=1;i<w.length;i++){const a=x.measureText(w.slice(0,i).join(' ')).width,b2=x.measureText(w.slice(i).join(' ')).width,df=Math.max(a,b2);if(df<bd){bd=df;best=i}}
  const l1=w.slice(0,best).join(' '),l2=w.slice(best).join(' ');fs=fit(l1.length>l2.length?l1:l2,1000,50,30,ff,'600');draw(l1,765);draw(l2,822)}
 // Күні мен уақыты - оң жақ төменгі шетте
 x.textAlign='right';x.fillStyle='#2393a8';x.font='500 28px MAlt, Onest, sans-serif';x.fillText(d.date+', '+d.time,1900,1375);
 window._certC=c;return c}
async function certPdf(){
 const msg=$('certMsg');msg.textContent='Дайындалуда…';
 try{
  const dl=await cuse('downloads');if(!dl){msg.textContent='Бұл көріністе файл жүктеу қолжетімсіз. Сайтты браузерде ашып көріңіз.';return}
  await loadJsPDF();const c=await certCanvas();
  const pdf=new window.jspdf.jsPDF({orientation:'landscape',unit:'mm',format:[297,210]});
  pdf.addImage(c.toDataURL('image/jpeg',.92),'JPEG',0,0,297,210);
  await dl.save({filename:'Quran-waqf-sertifikat.pdf',data:pdf.output('blob')});msg.textContent='Сертификат сақталды.';
 }catch(e){msg.textContent=e&&e.code=='declined'?'Жүктеу тоқтатылды.':'Сертификатты жүктеу мүмкін болмады. Қайталап көріңіз.'}}
async function certJpg(){
 const msg=$('certMsg');msg.textContent='Дайындалуда…';
 try{const dl=await cuse('downloads');if(!dl){msg.textContent='Бұл көріністе файл жүктеу қолжетімсіз.';return}
  const c=await certCanvas();const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));
  await dl.save({filename:'Quran-waqf-sertifikat.jpg',data:blob});msg.textContent='Сертификат сақталды.';
 }catch(e){msg.textContent=e&&e.code=='declined'?'Жүктеу тоқтатылды.':'Жүктеу мүмкін болмады. Қайталап көріңіз.'}}

/* ай сайынғы еске салғыш */
function monthly(){
 modal(`<h2>🔔 Ай сайынғы садақа</h2><p class="sub">Тұрақты садақа жасауды ұмытпау үшін ай сайынғы еске салғышты қосыңыз.</p>
 <form class="form" id="fRem">
  <div class="row"><label class="f">Аты-жөніңіз *<input name="Аты-жөні" required></label><label class="f">Телефон *<input name="Телефон" type="tel" required></label></div>
  <div class="row"><label class="f">Бағыт<select name="Бағыт">${TYPES.map(t=>`<option value="${esc(t[3])}">${esc(t[0])}</option>`).join('')}</select></label><label class="f">Ай сайынғы сома, ₸<input name="Сома" type="number" min="100" value="5000"></label></div>
  <div class="row"><label class="f">Айдың қай күні еске салу *<select name="Күні" required>${Array.from({length:28},(_,i)=>`<option${i==0?' selected':''}>${i+1}</option>`).join('')}</select></label>
  <label class="f">Сіздің банкіңіз<select name="Банк"><option>Kaspi Bank</option><option>Halyk Bank</option><option>Freedom Bank</option><option>Forte Bank</option><option>Басқа банк</option></select></label></div>
  <div class="sum"><div><span>Алушы</span><b>${esc(S.recipient)}</b></div>${S.bank_demo?'<div><span>Деректемелер</span><b>⏳ жақында жарияланады</b></div>':`<div><span>БСН</span><b>${esc(S.bin)}</b></div><div><span>IBAN (KZT)</span><b>${esc(ACC.KZT)}</b></div><div><span>Банк · БСК</span><b>${esc(S.bank)} · ${esc(S.bik)}</b></div>${S.kbe?`<div><span>КБе</span><b>${esc(S.kbe)}</b></div>`:''}`}</div>
  <p class="note">${S.bank_demo?'Қауіпсіздік үшін сайт карта нөмірін, CVV немесе банк құпия сөзін сұрамайды. Ай сайынғы аударымды өз банкіңіздің қосымшасында «Автотөлем» арқылы қор деректемелері жарияланғаннан кейін баптай аласыз.':'Қауіпсіздік үшін сайт карта нөмірін, CVV немесе банк құпия сөзін сұрамайды. Ай сайынғы аударымды өз банкіңіздің қосымшасында «Автотөлем» арқылы жоғарыдағы деректемелерге баптай аласыз.'}</p>
  <button class="btn btn-gold">🔔 Еске салғышты қосу</button></form>`);
 $('fRem').onsubmit=async e=>{e.preventDefault();const f=e.target,d=formData(f),b=f.querySelector('.btn');b.disabled=true;
  const r=await API('sub',{name:d['Аты-жөні'],phone:d['Телефон'],direction:d['Бағыт'],amount:d['Сома'],day:d['Күні'],bank:d['Банк']});b.disabled=false;if(r.error)return PERR(r.error);d.link=location.origin+PRE+'/donate/?m='+r.token;
  const can=D.push&&'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window&&Notification.permission!='denied';
  modal(`<div class="ok"><div class="big">🔔</div><h2>Ай сайынғы садақа қосылды</h2><p class="sub">${T('Әр айдың {0}-күні: {1}, {2}.',esc(d['Күні']),esc(label(d['Бағыт'])),fmt(d['Сома']||0))} ${T(can?'Еске салу хабарламасын осы құрылғыға қосыңыз.':'Еске салуды телефон күнтізбесіне қосыңыз.')}</p>
  <div class="cert-btns">${can?'<button class="btn btn-gold" id="pushBtn">🔔 Хабарлама алу</button>':''}<button class="btn ${can?'btn-line':'btn-gold'}" id="icsBtn">📅 Күнтізбеге қосу</button></div><span class="mail" id="icsMsg"></span>
  <p class="note"><a href="${esc(d.link)}">Төлеу немесе еске салғышты тоқтату беті</a></p></div>`);
  $('icsBtn').onclick=()=>saveIcs(d);if(can)$('pushBtn').onclick=()=>pushOn(r.token)}}
$('bell').onclick=monthly;if(QP.has('o')||QP.has('m'))$('bell').hidden=true;
async function pushOn(token){const m=$('icsMsg'),b=$('pushBtn');b.disabled=true;m.textContent='Қосылуда…';
 try{if(await Notification.requestPermission()!='granted'){m.textContent='Браузерде хабарламаға рұқсат берілмеді. Күнтізбеге қосуға болады.';b.disabled=false;return}
  await navigator.serviceWorker.register('/sw.js');const g=await navigator.serviceWorker.ready;
  const k=Uint8Array.from(atob(D.push.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));const s=await g.pushManager.getSubscription()||await g.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k});
  const r=await API('sub/push',{token,sub:s.toJSON()});if(r.error)throw 0;m.textContent='Дайын: хабарлама осы құрылғыға келеді.';b.remove()
 }catch(e){m.textContent='Хабарламаны қосу мүмкін болмады. Күнтізбеге қосуға болады.';b.disabled=false}}
async function saveIcs(d){
 const m=$('icsMsg');const dl=await cuse('downloads');if(!dl){m.textContent='Бұл көріністе файл жүктеу қолжетімсіз.';return}
 const now=new Date(),day=+d['Күні']||1;let st=new Date(now.getFullYear(),now.getMonth(),day,10,0);if(st<now)st=new Date(now.getFullYear(),now.getMonth()+1,day,10,0);
 const p=n=>String(n).padStart(2,'0'),dt=t=>`${t.getFullYear()}${p(t.getMonth()+1)}${p(t.getDate())}T${p(t.getHours())}${p(t.getMinutes())}00`;
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Uaqyp//KZ','BEGIN:VEVENT','UID:'+Date.now()+'@uaqyp','DTSTAMP:'+dt(now),'DTSTART:'+dt(st),'DURATION:PT15M','RRULE:FREQ=MONTHLY;BYMONTHDAY='+day,
  'SUMMARY:'+T('Ай сайынғы садақа - «Уақып» қоры'),'DESCRIPTION:'+label(d['Бағыт']||'')+' - '+(d['Сома']||'')+' ₸'+' '+d.link,'URL:'+d.link,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+T('Ай сайынғы садақа уақыты'),'TRIGGER:-PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
 try{await dl.save({filename:'ai-saiyn-sadaqa.ics',data:ics});m.textContent='Файлды ашып, күнтізбеге қосыңыз.'}catch(e){m.textContent=e&&e.code=='declined'?'Жүктеу тоқтатылды.':'Файлды сақтау мүмкін болмады.'}}

/* басқа */
$('fNews').onsubmit=async e=>{e.preventDefault();const f=e.target,d=formData(f);const ok=await saveReq('Жаңалықтарға жазылу',d);if(ok){f.reset();toast('Жазылдыңыз! Рахмет.')}else toast('Жазылу мүмкін болмады. Кейінірек қайталап көріңіз.')};
render();