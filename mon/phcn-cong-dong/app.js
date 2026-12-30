{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],app=$('#app');
const {bai:BAI,q:Q,de:DE}=window.GT,IDS=Object.keys(Q);IDS.forEach(i=>Q[i].id=i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const iso=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return iso(d)},gap=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const vn=s=>['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'][pd(s).getDay()]+', '+pd(s).getDate()+'/'+(pd(s).getMonth()+1);
const tron=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const so=n=>String(n).replace('.',','),ngan=n=>n.toLocaleString('vi-VN'),mm=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const CH='ABCD';

// ---- Lưu tiến độ: máy này trước, rồi đồng bộ theo tài khoản. Bản có thời điểm (at) mới hơn thắng. ----
// cau[id]=[số lần đúng, số lần sai, lần cuối đúng 1/0, bậc ôn, ngày ôn lại, at]
const KEY='phcncd1',S={exam:{v:'',at:0},run:{v:null,at:0},cau:{},sao:{},hoc:{},bl:{}};
function merge(o){if(!o||typeof o!=='object')return;for(const k of['exam','run'])if((o[k]?.at||0)>S[k].at)S[k]=o[k];
  for(const i in o.cau||{})if(Q[i]&&(!S.cau[i]||o.cau[i][5]>S.cau[i][5]))S.cau[i]=[...o.cau[i]];
  for(const k of['sao','hoc','bl'])for(const i in o[k]||{})if(!S[k][i]||(o[k][i]?.at||0)>S[k][i].at)S[k][i]=o[k][i];
  Object.keys(S.bl).sort((a,b)=>S.bl[b].at-S.bl[a].at).slice(40).forEach(i=>delete S.bl[i])}
try{merge(JSON.parse(localStorage.getItem(KEY)))}catch{}
let ref=null,busy=false,dirty=false,tmr;
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
function save(){local();dirty=true;clearTimeout(tmr);tmr=setTimeout(push,1500)}
async function push(){if(!ref||busy||!dirty)return;busy=true;dirty=false;try{merge({});await ref.set(JSON.parse(JSON.stringify(S)))}catch{dirty=true}busy=false;if(dirty){clearTimeout(tmr);tmr=setTimeout(push,15000)}}
const put=(k,i,v)=>{S[k][i]={v,at:Date.now()};save()};
const setRun=v=>{S.run={v,at:Date.now()};save()};
(async()=>{try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]),id=db&&user&&await user.id();if(!id)return;const r=db.doc('data/users/'+id+'/tiendo');
  r.onSnapshot(s=>{if(s.metadata?.fromCache)return;const old=JSON.stringify(S);if(s.exists)merge(s.data());local();if(!ref){ref=r;dirty=true;push()}
    if(old!==JSON.stringify(S)&&['lo-trinh','bai-hoc','thi-thu'].includes(view())&&!/INPUT|SELECT/.test(document.activeElement?.tagName))render()},()=>{})}catch{}})();
let ask=null;(async()=>{try{ask=await claude.use('sample')}catch{}$$('.ai').forEach(e=>e.hidden=!ask)})();
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,5000)};

// ---- Bác sĩ Mèo và hiệu ứng ----
// mat: 'thuong' (mở mắt), 'vui' (cười tít, giơ tay), 'buon' (rưng rưng), 'ngu' (ngủ gật)
const TIM='M0 6C-9 -1 -7 -9 -2.5 -9C-.8 -9 0 -7.6 0 -6.6C0 -7.6 .8 -9 2.5 -9C7 -9 9 -1 0 6Z';
const CHAN='M0 7C-5.500 7 -6.500 2.500 -3.500 0C-1.500 -2 1.500 -2 3.500 0C6.500 2.500 5.500 7 0 7ZM-7.500 -.500a2.200 2.800 0 1 1 .01 0ZM-3 -4.200a2.200 2.900 0 1 1 .01 0ZM3 -4.200a2.200 2.900 0 1 1 .01 0ZM7.500 -.500a2.200 2.800 0 1 1 .01 0Z';
const meo=(mat='thuong',lop='')=>`<svg class="meo ${mat} ${lop}" viewBox="0 0 200 214" aria-hidden="true"><ellipse class="bong" cx="100" cy="207" rx="54" ry="6"/><g class="nguoi">
<g class="duoi"><path class="vien" d="M136 192C172 196 182 170 172 146"/><path class="ruot" d="M136 192C172 196 182 170 172 146"/><path class="van" d="M173 152L171.500 143"/></g>
<path class="ao" d="M58 204C52 168 72 146 100 146S148 168 142 204Z"/><path class="trongao" d="M86 147L100 176L114 147Z"/><path class="nep" d="M86 147L100 176L114 147M100 176V203"/>
<ellipse class="long" cx="80" cy="203" rx="17" ry="8"/><ellipse class="long" cx="120" cy="203" rx="17" ry="8"/>
<path class="ong" d="M78 152C74 176 92 184 92 172M122 152C126 170 120 176 120 182"/><circle class="loa" cx="120" cy="187" r="6"/>
<g class="tai t1"><path class="long" d="M46 82L44 34Q46 26 54 31L88 56Z"/><path class="hg" d="M54 68L53 44L72 57Z"/></g>
<g class="tai t2"><path class="cam" d="M154 82L156 34Q154 26 146 31L112 56Z"/><path class="hg" d="M146 68L147 44L128 57Z"/></g>
<ellipse class="long" cx="100" cy="102" rx="62" ry="52"/><path class="dom" d="M108 51C140 52 161 74 161 100C146 98 128 90 120 76C114 66 110 58 108 51Z"/>
<path class="mu" d="M62 66C64 42 80 34 100 34S136 42 138 66C124 58 76 58 62 66Z"/><path class="tm" d="M96 40h8v7h7v8h-7v6h-8v-6h-7v-8h7Z"/>
<path class="rau" d="M46 108L20 103M46 116L21 120M154 108L180 103M154 116L179 120"/><ellipse class="ma" cx="59" cy="118" rx="10" ry="6.500"/><ellipse class="ma" cx="141" cy="118" rx="10" ry="6.500"/>
${mat==='vui'?'<path class="net" d="M66 104q10 -13 20 0M114 104q10 -13 20 0"/><path class="mieng" d="M88 121q12 20 24 0Z"/>':mat==='ngu'?'<path class="net" d="M66 101q10 9 20 0M114 101q10 9 20 0M94 122q6 5 12 0"/>':`<g class="mat"><ellipse cx="76" cy="101" rx="8" ry="10"/><ellipse cx="124" cy="101" rx="8" ry="10"/><circle class="sang" cx="79" cy="97" r="3"/><circle class="sang" cx="127" cy="97" r="3"/></g>${mat==='buon'?'<path class="net" d="M64 86l15 -5M136 86l-15 -5M91 128q9 -9 18 0"/><path class="le" d="M134 113q-6 9 0 12q6 -3 0 -12Z"/>':'<path class="net" d="M88 119q6 7 12 0q6 7 12 0"/>'}`}
<path class="mui" d="M95 112h10l-5 5Z"/>
${mat==='vui'?'<g class="gio1"><path class="tayao" d="M66 170L42 142"/><circle class="long" cx="39" cy="138" r="10"/></g><g class="gio2"><path class="tayao" d="M134 170L158 142"/><circle class="long" cx="161" cy="138" r="10"/></g>':'<g class="tay"><path class="bangk" d="M58 166h38v28h-38Z"/><path class="kep" d="M69 162h16v7h-16Z"/><path class="dongk" d="M64 176h26M64 182h26M64 188h16"/><circle class="long" cx="58" cy="184" r="9"/></g><circle class="long" cx="140" cy="182" r="9"/>'}</g>${mat==='ngu'?'<g class="zz"><text x="158" y="52" font-size="24">z</text><text x="174" y="34" font-size="32">z</text></g>':''}</svg>`;
const NOI={vui:['Meo! Đúng rồi!','Chuẩn luôn!','Nhớ tốt ghê!','Quá đỉnh!'],buon:['Không sao, đọc giải thích nhé','Sai một lần để nhớ lâu hơn','Câu này sẽ quay lại để bạn gỡ'],thuong:['Đọc kỹ câu hỏi nhé','Từ từ, mèo chờ','Bạn chọn đáp án nào?'],thi:['Bình tĩnh, bạn làm được','Câu khó cứ đánh dấu, làm sau','Cố lên, sắp xong rồi']};
const loi=(k,n)=>NOI[k][n%NOI[k].length],em=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function no(x,y,n=16){if(em()||!document.body.animate)return;const M=['#ff5c93','#ffb3cc','#ffd166','#c9a7ff','#ff8fab'];
  for(let i=0;i<n;i++){const e=document.createElement('span');e.className='hat';e.innerHTML=`<svg viewBox="-10 -10 20 18" width="${12+Math.random()*14}"><path fill="${M[i%5]}" d="${i%3===1?TIM:i%3?CHAN:'M0 -9L2.500 -3L9 -2.500L4 1.500L5.500 8L0 4.500L-5.500 8L-4 1.500L-9 -2.500L-2.500 -3Z'}"/></svg>`;document.body.append(e);
    const a=Math.random()*6.283,d=50+Math.random()*(n>30?300:90),dx=Math.cos(a)*d,dy=Math.sin(a)*d-50;
    e.animate([{transform:`translate(${x}px,${y}px) scale(.2)`,opacity:1},{transform:`translate(${x+dx}px,${y+dy}px) scale(1.1) rotate(${dx}deg)`,opacity:1,offset:.5},{transform:`translate(${x+dx*1.15}px,${y+dy+130}px) scale(.7) rotate(${dx*2}deg)`,opacity:0}],{duration:900+Math.random()*800,easing:'cubic-bezier(.2,.7,.4,1)',fill:'forwards'}).onfinish=()=>e.remove()}}
const noo=(q,n)=>{const e=$(q)?.getBoundingClientRect();if(e)no(e.left+e.width/2,Math.min(Math.max(e.top+e.height/2,80),innerHeight-40),n)};
const chuoi=r=>{let n=0;for(let k=r.cur;k>=0&&r.ans[r.ids[k]]===Q[r.ids[k]].c;k--)n++;return n};
const trong=t=>`<div class="trong">${meo('ngu')}<p>${t}</p></div>`;

// ---- Thống kê ----
const CACH=[1,2,4,7,15];
function ghi(id,ok){const c=S.cau[id]?[...S.cau[id]]:[0,0,0,0,'',0],t=iso();
  if(ok){c[0]++;if(c[1]&&(!c[4]||c[4]<=t)){c[3]=Math.min(c[3]+1,5);c[4]=add(t,CACH[Math.min(c[3],4)])}}else{c[1]++;c[3]=0;c[4]=add(t,1)}
  c[2]=ok?1:0;c[5]=Date.now();S.cau[id]=c}
const dung=ids=>ids.filter(i=>S.cau[i]?.[2]).length,lamroi=ids=>ids.filter(i=>S.cau[i]).length;
const cua=n=>IDS.filter(i=>Q[i].b===n),yeu=()=>IDS.filter(i=>S.cau[i]?.[1]&&S.cau[i][3]<3),han=()=>yeu().filter(i=>S.cau[i][4]<=iso()),sao=()=>IDS.filter(i=>S.sao[i]?.v);
const vach=(a,b,l)=>`<div class="tl2"><div class="bar" role="img" aria-label="${l} ${a} trên ${b}"><i style="width:${b?a/b*100:0}%"></i></div><span class="nho mut">${l} ${a}/${b} câu</span></div>`;

// ---- Lộ trình: tính lại từ hôm nay. Trước 07/01/2027 người học còn các môn khác nên xếp nhẹ (2 ngày 1 bài). ----
const NHE='2027-01-07',nang=d=>d<=NHE?.5:1;
function plan(){const t=iso(),xongnay=Object.values(S.hoc).some(h=>h.v===t),con=BAI.filter(b=>!S.hoc[b.n]?.v),ex=S.exam.v>t?S.exam.v:'',out={},pu=(d,o)=>(out[d]??=[]).push(o);let ds=[],on=[],d=t;
  if(ex){const D=gap(t,ex),M=D>=12?4:D>=6?2:D>=3?1:0;ds=Array.from({length:Math.max(1,D-M)},(_,i)=>add(t,i));on=Array.from({length:D-ds.length},(_,i)=>add(t,ds.length+i))}
  else{let c=0;while(c<con.length||!ds.length){ds.push(d);c+=nang(d);d=add(d,1)}on=[0,1,2,3].map(i=>add(d,i))}
  const C=ds.reduce((a,x)=>a+nang(x),0);let a=0,k=0;const moi=[];
  for(const x of ds){a+=nang(x);const den=Math.round(a/C*con.length-1e-9+(a===C?1e-6:0));while(k<Math.min(con.length,Math.max(den,x===t&&con.length&&!xongnay?1:0))){pu(x,{k:'hoc',b:con[k]});moi.push([con[k],x]);k++}}
  while(k<con.length)pu(ds.at(-1),{k:'hoc',b:con[k++]});
  on.forEach((x,i)=>pu(x,{k:'thi',i}));if(!con.length&&!on.includes(t)&&ds.includes(t))pu(t,{k:'thi',i:0});
  return{t,ex,out,con,ngay:[...new Set([...ds,...on])]}}
const homqua=()=>{const t=iso();return BAI.filter(b=>{const v=S.hoc[b.n]?.v;return v&&[1,3,7,14].includes(gap(v,t))&&!S.sao['on'+b.n+t]?.v})};

function vLo(){const p=plan(),t=p.t,h=han(),on=homqua(),d=dung(IDS),r=S.run.v,nay=p.out[t]||[];
  const viec=[];if(r)viec.push([`Đang làm dở: ${esc(r.ten)}`,`Đã trả lời ${Object.keys(r.ans).length}/${r.ids.length} câu`,`<a class="btn pri" href="#lam">Làm tiếp</a>`]);
  if(h.length)viec.push([`Ôn ${h.length} câu sai đến hạn`,'Câu từng làm sai, đến lịch gặp lại',`<button data-go="han">Ôn câu sai</button>`]);
  on.forEach(b=>viec.push([`Ôn lại bài ${b.n}: ${esc(b.t)}`,'15 câu ngẫu nhiên để khỏi quên',`<button data-on="${b.n}">Ôn 15 câu</button>`]));
  nay.forEach(o=>viec.push(o.k==='hoc'?[`Học bài ${o.b.n}: ${esc(o.b.t)}`,`${o.b.s.length} phần, ${cua(o.b.n).length} câu hỏi. Đã làm ${lamroi(cua(o.b.n))} câu`,`<a class="btn ${r?'':'pri'}" href="#bai-${o.b.n}">Vào bài</a>`]:['Làm một đề thi thử','50 câu, rồi xem lại từng câu sai',`<a class="btn" href="#thi-thu">Chọn đề</a>`]));
  const conlai=p.ngay.filter(x=>x>t);
  const cau=!d?'Bác sĩ Mèo học cùng bạn nhé!':h.length?`Có ${h.length} câu sai đang chờ gỡ`:p.con.length?`Đã đúng ${ngan(d)} câu, học tiếp nào!`:'Học hết bài rồi, luyện đề thôi!';
  return`<section class="bia"><div class="troi" aria-hidden="true">${[8,21,37,52,68,83,94].map((x,i)=>`<svg viewBox="-11 -11 22 20" style="left:${x}%;--t:${7+i%4*2}s;--c:${-i*1.7}s;width:${16+i%3*9}px"><path d="${i%2?TIM:CHAN}"/></svg>`).join('')}</div>
  <div class="cum"><h1>Hôm nay học gì</h1><p>${vn(t)}${p.ex?`. Còn ${gap(t,p.ex)} ngày đến ngày thi`:''}</p><label class="f">Ngày thi<input type="date" id="ngaythi" value="${esc(S.exam.v)}" min="${t}"></label></div>
  <div class="ban"><p class="noi">${cau}</p><button class="cham" data-meo aria-label="Chạm vào bác sĩ Mèo">${meo(d?'vui':'thuong')}</button></div></section>
  <section class="o kh2">${viec.map(v=>`<div class="viec"><div><h3>${v[0]}</h3><p class="mut">${v[1]}</p></div>${v[2]}</div>`).join('')||'<p>Hôm nay không còn việc nào. Có thể luyện thêm ở mục Câu hỏi.</p>'}</section>
  ${p.ex?'':`<p class="mut kh2">Chưa có ngày thi nên lịch đang xếp tạm. Nhập ngày thi, lịch sẽ tự chia lại.</p>`}
  <section class="kh cum"><h2>Đã nắm được bao nhiêu</h2><div class="hang" style="gap:14px 40px"><p><span class="so" style="font-size:40px">${ngan(d)}</span> / ${ngan(IDS.length)} câu lần cuối làm đúng</p><p><span class="so" style="font-size:40px">${BAI.length-p.con.length}</span> / ${BAI.length} bài đã học xong</p></div>${vach(d,IDS.length,'Làm đúng')}</section>
  <section class="kh cum"><h2>Những ngày tới</h2><p class="mut">${t<NHE?'Đến hết 7/1 lịch để nhẹ hơn vì còn các môn thi khác. ':''}Bỏ lỡ ngày nào thì bài đó tự dồn sang ngày sau.</p><div>${conlai.map(x=>`<div class="ngay"><span class="mut">${vn(x)}</span><span>${(p.out[x]||[]).map(o=>o.k==='hoc'?`Bài ${o.b.n}: ${esc(o.b.t)}`:'Đề thi thử 50 câu và ôn câu sai').join('<br>')||'Ôn câu sai, đọc nốt bài đang học'}</span></div>`).join('')}${p.ex?`<div class="ngay nay"><span>${vn(p.ex)}</span><span>Ngày thi</span></div>`:''}</div></section>
  <section class="kh cum bai"><h2>Cách học một bài</h2><ul style="margin:0;padding-left:22px"><li>Đọc hết một phần, làm ngay câu hỏi của phần đó. Sai câu nào đọc giải thích câu đó.</li><li>Xong các phần, làm lại toàn bộ câu hỏi của bài.</li><li>Câu sai tự vào sổ và quay lại sau 1, 2, 4, 7 ngày cho đến khi đúng 3 lần.</li><li>Bốn ngày cuối chỉ làm đề và ôn câu sai, không học bài mới.</li></ul></section>`}

// ---- Bài học ----
const tieude={A:'Phần 1: Nền tảng, tổ chức, dụng cụ',B:'Phần 2: PHCN cho 7 nhóm khó khăn'};
const vBai=()=>`<h1>${BAI.length} bài học</h1><p class="mut kh2">Mỗi bài chia thành các phần ngắn, sau mỗi phần có câu hỏi.</p>${['A','B'].map(k=>`<section class="kh dsb"><h2 style="margin-bottom:10px">${tieude[k]}</h2>${BAI.filter(b=>b.ph===k).map(b=>{const c=cua(b.n);return`<a class="b" href="#bai-${b.n}"><span class="tron ${S.hoc[b.n]?.v?'day':''}">${b.n}</span><span><span class="tb">${esc(b.t)}</span>${S.hoc[b.n]?.v?'<br><span class="nho mut">Đã học xong</span>':''}</span>${vach(dung(c),c.length,'Đúng')}</a>`}).join('')}</section>`).join('')}`;
const khoi=d=>d[0]==='c'?`<ol class="chuoi">${d[1].map(([x,c],i)=>`<li class="c${i%6}">${c?`<em>${esc(c)}</em>`:''}<span>${md(x)}</span></li>`).join('')}</ol>`:d[0]==='h'?`<figure class="thap"><figcaption>${esc(d[1])}</figcaption>${d[2].map(([a,b],i,A)=>`<div class="c${i%6}"><b style="--r:${Math.round(46+54*i/Math.max(1,A.length-1))}%">${md(a)}</b><p>${md(b||'')}</p></div>`).join('')}</figure>`:d[0]==='p'?`<p>${md(d[1])}</p>`:d[0]==='l'?`<ul>${d[1].map(x=>`<li>${md(x)}</li>`).join('')}</ul>`:d[0]==='t'?`<div class="bang"><table class="stack"><tr>${d[1][0].map(x=>`<th>${md(x)}</th>`).join('')}</tr>${d[1].slice(1).map(r=>`<tr>${r.map((x,i)=>`<td data-h="${esc(d[1][0][i].replace(/\*\*/g,''))}">${md(x)}</td>`).join('')}</tr>`).join('')}</table></div>`:d[0]==='w'?`<p class="ghi"><strong>Lưu ý.</strong> ${md(d[1])}</p>`:`<div class="meonho">${meo('vui')}<p><strong>Bác sĩ Mèo mách.</strong> ${md(d[1].replace(/^(Mẹo( nhớ| cơ chế)?[^:]{0,14}): /,'').replace(/^\**./,c=>c.toUpperCase()))}</p></div>`;
function vMot(n){const b=BAI[n-1],c=cua(n);
  return`<article class="bai"><p><a href="#bai-hoc">Tất cả bài học</a></p><h1 style="margin-top:10px">Bài ${n}: ${esc(b.t)}</h1><p class="vd kh2">${esc(b.y)}</p>
  <p class="kh2"><a class="btn" href="#so-do-${n}">Xem sơ đồ tư duy</a></p>
  <div class="ml">${b.s.map((s,i)=>`<a href="#bai-${n}" data-toi="p${i}">${esc(s.t)}</a>`).join('')}</div>
  ${b.s.map((s,i)=>`<section id="p${i}"><h2>${esc(s.t)}</h2><p class="nho mut">Giáo trình trang ${esc(s.p)}</p><div class="bd">${s.d.map(khoi).join('')}</div>
  <div class="o nen hang giua" style="margin-top:20px"><div><strong>${s.q.length} câu hỏi của phần này</strong><br><span class="mut">Đã làm ${lamroi(s.q)}, đúng ${dung(s.q)}</span></div><button class="pri" data-muc="${n}-${i}">Làm từ dễ đến khó</button><div class="hang mm">${theoMuc(s.q).map((l,k)=>l.length?`<button class="mk m${k+1}" data-muc="${n}-${i}-${k+1}">${MUC[k+1]}: ${l.length} câu</button>`:'').join('')}</div></div></section>`).join('')}
  <section class="cum"><h2>Tổng ôn bài ${n}</h2><div class="hang"><button class="pri" data-cabai="${n}">Làm cả ${c.length} câu</button><button data-on="${n}">Ôn nhanh 15 câu</button><button data-xong="${n}">${S.hoc[n]?.v?'Bỏ đánh dấu đã học':'Đánh dấu đã học xong'}</button></div>
  <div class="hang giua">${n>1?`<a href="#bai-${n-1}">Bài ${n-1}</a>`:'<span></span>'}${n<BAI.length?`<a href="#bai-${n+1}">Bài ${n+1}</a>`:''}</div></section></article>`}

// ---- Sơ đồ tư duy: dựng từ chính nội dung bài, mỗi phần là một nhánh, mỗi ý là một thẻ ----
const moSd=new Set;let coSd=1;
const y=sec=>sec.m.map(([t,c])=>c.length?{t:`**${t}**`,c}:{t,c});
const nhanh=(id,c,ten,phu,the,mo)=>`<div class="nhanh c${c%6} ${mo?'mo':''}" data-n="${id}"><button class="nut" data-sd="${id}" aria-expanded="${!!mo}"><span>${ten}</span><small>${phu}</small></button><div class="con">${the}</div></div>`;
function vSd(n){const b=n&&BAI[n-1],N=b?b.s.map((s,i)=>{const id=n+'-'+i;return nhanh(id,i,esc(s.t),`${y(s).length} ý`,y(s).map(o=>`<div class="yy"><p>${md(o.t)}</p>${o.c.length?`<ul>${o.c.map(x=>`<li>${md(x)}</li>`).join('')}</ul>`:''}</div>`).join('')+`<button class="chu" data-muc="${id}">Làm ${s.q.length} câu của nhánh này</button>`,moSd.has(id))})
    :['A','B'].map((k,i)=>nhanh('p'+k,i*4,tieude[k],`${BAI.filter(b=>b.ph===k).length} bài`,BAI.filter(b=>b.ph===k).map(b=>`<a class="yy" href="#so-do-${b.n}"><p><strong>Bài ${b.n}.</strong> ${esc(b.t)}</p></a>`).join(''),1));
  const g=b?Math.ceil(N.length/2):1;
  return`<h1>${b?`Sơ đồ bài ${n}`:'Sơ đồ cả môn'}</h1><p class="mut" style="margin-top:6px">${b?'Nhìn tên nhánh, tự nhớ các ý bên trong, rồi bấm vào nhánh để mở ra kiểm tra.':'Bấm vào một bài để mở sơ đồ chi tiết của bài đó.'}</p>
  <div class="hang kh2 dk"><select id="chonsd" aria-label="Chọn sơ đồ">${opt([['','Cả môn'],...BAI.map(b=>[b.n,`Bài ${b.n}: ${b.t}`])],n||'')}</select>${b?`<button data-sdhet="1">Mở hết</button><button data-sdhet="0">Thu gọn</button>`:''}<button data-sdco="-.1" aria-label="Thu nhỏ">Nhỏ</button><button data-sdco=".1" aria-label="Phóng to">To</button>${b?`<a href="#bai-${n}">Đọc bài giảng</a>`:''}</div>
  <div class="sodo"><div class="cay" style="font-size:${16*coSd}px"><svg class="dsd" aria-hidden="true"></svg><div class="ben phai">${N.slice(0,g).join('')}</div><div class="goc">${meo('vui')}<strong>${b?esc(b.t):'PHCN dựa vào cộng đồng'}</strong></div><div class="ben trai">${N.slice(g).join('')}</div></div></div>`}
let xemSd;
function veDay(){const c=$('.cay');if(!c)return;const w=c.parentElement.clientWidth,k=w>=1100*Math.max(1,coSd)?'hai':w>=680?'mot':'doc';if(c.dataset.k!==k)c.dataset.k=k;
  const o=e=>({x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight}),G=o($('.goc',c));let p='';
  const noi=(a,b,trai)=>{const x1=trai?a.x:a.x+a.w,x2=trai?b.x+b.w:b.x,y1=a.y+a.h/2,y2=b.y+b.h/2,m=(x1+x2)/2;return`M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`},goc=(a,b,x)=>`M${x} ${a.y+a.h}V${b.y+b.h/2-12}q0 12 12 12H${b.x}`;
  $$('.nhanh',c).forEach(n=>{const t=k==='hai'&&n.parentElement.classList.contains('trai'),B=o($('.nut',n)),cl=n.className.match(/c\d/)[0];
    p+=`<path class="${cl} to" d="${k==='doc'?goc(G,B,G.x+8):noi(G,B,t)}"/>`;if(n.classList.contains('mo'))$$('.con>*',n).forEach(e=>p+=`<path class="${cl}" d="${k==='doc'?goc(B,o(e),B.x+18):noi(B,o(e),t)}"/>`)});
  $('.dsd',c).innerHTML=p}
const moNhanh=(id,m)=>{const n=$(`[data-n="${id}"]`);if(!n)return;m??=!n.classList.contains('mo');n.classList.toggle('mo',m);$('.nut',n).setAttribute('aria-expanded',m);m?moSd.add(id):moSd.delete(id);veDay()};

// ---- Phiên làm bài. kieu: luyen (xem đáp án ngay) hoặc thi (chấm khi nộp) ----
function mo(ten,ids,kieu='luyen',phut=0,them={}){ids=ids.filter(i=>Q[i]);if(!ids.length){toast('Không có câu nào phù hợp.');return}
  const cu=S.run.v;if(cu&&cu.kieu==='thi'&&Object.keys(cu.ans).length&&!them.ok){hoi('Bài thi "'+cu.ten+'" đang làm dở. Mở bài mới sẽ bỏ bài đó.','Bỏ bài cũ, mở bài mới',()=>mo(ten,ids,kieu,phut,{...them,ok:1}));return}
  const ord={};ids.forEach(i=>ord[i]=(Q[i].x?[0,1,2,3]:tron([0,1,2,3])).join(''));delete them.ok;
  setRun({ten,ids,kieu,ord,ans:{},cur:0,co:{},bd:Date.now(),het:phut?Date.now()+phut*6e4:0,...them});location.hash==='#lam'?render():location.hash='lam'}
function hoi(m,n,f){$('#hoi')?.remove();app.insertAdjacentHTML('afterbegin',`<div class="ghi hang giua" id="hoi" style="margin-bottom:20px" role="alert"><span>${esc(m)}</span><span class="hang"><button class="pri" id="co">${esc(n)}</button><button id="khong">Để sau</button></span></div>`);
  $('#co').onclick=()=>{$('#hoi').remove();f()};$('#khong').onclick=()=>$('#hoi').remove();$('#hoi').scrollIntoView({block:'center'});$('#co').focus()}
const muc=q=>BAI[q.b-1].s[q.s];
const nguon=q=>`<a href="#bai-${q.b}" data-toi="p${q.s}">Bài ${q.b}, phần "${esc(muc(q).t)}"</a> (giáo trình trang ${esc(muc(q).p)})`;
const MUC=['','Dễ','Trung bình','Khó'],nhMuc=m=>`<span class="mk m${m}">${MUC[m]}</span>`,theoMuc=ids=>[1,2,3].map(m=>ids.filter(i=>Q[i].m===m));
const nhan=q=>[nhMuc(q.m)+` Bài ${q.b}`,q.g===1?'Câu trong giáo trình':q.g===2?'Câu trong giáo trình, đáp án chưa chắc chắn':''].filter(Boolean).join(' · ');
function phuongan(q,ord,a,hien){return[...ord].map((o,k)=>{o=+o;const d=hien&&o===q.c,s=hien&&a===o&&o!==q.c,t=d?(a===o?'Bạn chọn đúng':'Đáp án đúng'):s?'Bạn chọn':'';
  const c=d?'dung':s?'sai':!hien&&a===o?'chon':'';return hien?`<div class="p ${c}"><span class="tron">${CH[k]}</span><span>${esc(q.o[o])}</span>${t?`<small>${t}</small>`:''}</div>`:`<button class="${c}" data-pa="${o}" aria-pressed="${a===o}"><span class="tron">${CH[k]}</span><span>${esc(q.o[o])}</span></button>`}).join('')}
const giai=(q,ord)=>`<div class="gt"><p><strong>Đáp án ${CH[ord.indexOf(q.c)]}.</strong> ${esc(chuyen(q,ord))}</p>${q.g===2?'<p>Giáo trình không in đáp án và câu này có chỗ chưa khớp với bài. Nên hỏi lại thầy cô.</p>':''}<p class="nho">Xem lại: ${nguon(q)}</p><div class="ai" ${ask?'':'hidden'}><button class="chu" data-ai="${q.id}">Hỏi Claude giải thích kỹ hơn</button><p class="tl" data-tl="${q.id}" aria-live="polite"></p></div></div>`;
const chuyen=q=>q.e;
const nutsao=q=>`<button class="chu" data-sao="${q.id}" aria-pressed="${!!S.sao[q.id]?.v}">${S.sao[q.id]?.v?'Bỏ lưu câu này':'Lưu câu này'}</button>`;
let dong;
function vLam(){const r=S.run.v;if(!r)return`<h1>Chưa có bài nào đang làm</h1><p class="kh2"><a class="btn pri" href="#ngan-hang">Chọn câu hỏi</a></p>`;
  const thi=r.kieu==='thi',id=r.ids[r.cur],q=Q[id],a=r.ans[id],hien=!thi&&a!==undefined,n=r.ids.length,da=Object.keys(r.ans).length;
  return`<div class="lam"><section><div class="hang giua"><p class="mut">${esc(r.ten)}. Câu ${r.cur+1}/${n}</p>${thi?'':`<p class="the">${nhan(q)}</p>`}</div>
  <h1 class="hoi" id="cauhoi" tabindex="-1" style="font-family:inherit">${esc(q.q)}</h1><div class="pa">${phuongan(q,r.ord[id],a,hien)}</div>${hien?giai(q,r.ord[id]):''}
  <div class="hang giua kh2 buoc"><button data-buoc="-1" ${r.cur?'':'disabled'}>Câu trước</button>${thi?`<button class="chu" data-co aria-pressed="${!!r.co[id]}">${r.co[id]?'Bỏ đánh dấu xem lại':'Đánh dấu xem lại'}</button>`:nutsao(q)}${r.cur<n-1?`<button class="${thi||hien?'pri':''}" data-buoc="1">Câu sau</button>`:`<button class="pri" data-nop>${thi?'Nộp bài':'Xem kết quả'}</button>`}</div></section>
  <aside class="phieu o"><div class="ke">${meo(thi||!hien?'thuong':a===q.c?'vui':'buon',hien?'moi':'')}<p class="noi">${thi?loi('thi',r.cur):!hien?loi('thuong',r.cur):a===q.c?(chuoi(r)>2?`Đúng ${chuoi(r)} câu liền!`:loi('vui',r.cur)):loi('buon',r.cur)}</p></div><div class="hang giua"><div>${r.het?`<span class="gio" id="gio" role="timer">${mm((r.het-Date.now())/1e3)}</span><br>`:''}<span class="mut">Đã trả lời ${da}/${n}</span></div>${r.cur<n-1?`<button data-nop>${thi?'Nộp bài':'Dừng, xem kết quả'}</button>`:''}</div>
  <div class="luoi">${r.ids.map((i,k)=>{const x=r.ans[i];return`<button data-cau="${k}" class="${x===undefined?'':thi?'co':x===Q[i].c?'d':'s'} ${k===r.cur?'day':''} ${r.co[i]?'xl':''}" aria-label="Câu ${k+1}${x===undefined?', chưa trả lời':''}${r.co[i]?', xem lại':''}">${k+1}</button>`}).join('')}</div></aside></div>`}
function chon(o){const r=S.run.v,id=r.ids[r.cur];if(r.kieu!=='thi'&&r.ans[id]!==undefined)return;r.ans[id]=o;if(r.kieu!=='thi')ghi(id,o===Q[id].c);setRun(r);render(1);if(r.kieu!=='thi'){$('.lam').classList.add('vua');$('.gt')?.scrollIntoView({block:'nearest'});if(o===Q[id].c)noo('.pa .dung .tron',chuoi(r)>2?26:14)}}
function sang(k){const r=S.run.v;if(k<0||k>=r.ids.length)return;r.cur=k;setRun(r);render(1);const h=$('#cauhoi');h.focus({preventScroll:true});if(h.getBoundingClientRect().top<70||scrollY>200)scrollTo(0,0)}
function nop(ep){const r=S.run.v;if(!r)return;const da=Object.keys(r.ans).length;if(!da&&!ep){setRun(null);location.hash='lo-trinh';return}
  if(!ep&&r.kieu==='thi'&&da<r.ids.length){hoi(`Còn ${r.ids.length-da} câu chưa trả lời.`,'Vẫn nộp bài',()=>nop(1));return}
  const ids=r.kieu==='thi'?r.ids:r.ids.filter(i=>r.ans[i]!==undefined);if(r.kieu==='thi')ids.forEach(i=>{if(r.ans[i]!==undefined)ghi(i,r.ans[i]===Q[i].c)});
  const id='k'+Date.now().toString(36);S.bl[id]={v:{ten:r.ten,kieu:r.kieu,ids,a:ids.map(i=>r.ans[i]??-1),o:ids.map(i=>r.ord[i]),gi:Math.round((Math.min(Date.now(),r.het||Infinity)-r.bd)/1e3),de:r.de??null},at:Date.now()};
  if(r.bai&&da>=r.ids.length*.8&&r.ids.length===cua(r.bai).length&&!S.hoc[r.bai]?.v)S.hoc[r.bai]={v:iso(),at:Date.now()};
  if(r.onb)S.sao['on'+r.onb+iso()]={v:1,at:Date.now()};
  setRun(null);if(ep===2)toast('Hết giờ, bài đã được nộp.');location.hash='kq-'+id;if(tinh(S.bl[id].v).diem>=5)setTimeout(()=>noo('.kq .meo',60),350)}

// ---- Kết quả ----
const tinh=b=>{const n=b.ids.filter(i=>Q[i]).length,d=b.ids.filter((i,k)=>Q[i]&&b.a[k]===Q[i].c).length;return{n,d,bo:b.a.filter(x=>x<0).length,diem:n?Math.round(d/n*100)/10:0}};
let locKq='sai';
function vKq(id){const b=S.bl[id]?.v;if(!b)return`<h1>Không tìm thấy bài làm này</h1><p class="kh2"><a class="btn" href="#thi-thu">Về phần thi thử</a></p>`;
  const t=tinh(b),R=b.ids.map((i,k)=>({q:Q[i],a:b.a[k],o:b.o[k],k})).filter(x=>x.q),sai=R.filter(x=>x.a!==x.q.c),bai=[...new Set(R.map(x=>x.q.b))].sort((a,c)=>a-c);
  const mc={};sai.forEach(x=>{const m=x.q.b+'-'+x.q.s;(mc[m]??={n:0,q:x.q}).n++});const top=Object.values(mc).sort((a,c)=>c.n-a.n).slice(0,5);
  if(!sai.length)locKq='het';const ds=R.filter(x=>locKq==='het'||(locKq==='sai'?x.a!==x.q.c:x.a<0));
  return`<section class="bia kq"><div class="cum"><p>${esc(b.ten)}</p><h1>${t.diem>=8?'Giỏi quá!':t.diem>=5?'Ổn rồi, cố thêm chút nữa':'Chưa sao, gỡ lại từng câu nhé'}</h1><div class="hang" style="gap:12px 36px;align-items:end"><p><span class="so diem">${so(t.diem)}</span> /10 điểm</p><p>Đúng <strong>${t.d}</strong>, sai <strong>${t.n-t.d-t.bo}</strong>${t.bo?`, bỏ trống <strong>${t.bo}</strong>`:''} trên ${t.n} câu<br><span class="mut">Thời gian ${mm(b.gi)}${b.kieu==='thi'&&t.n?`, trung bình ${Math.round(b.gi/t.n)} giây một câu`:''}</span></p></div></div><div class="ban"><button class="cham" data-meo aria-label="Chạm vào bác sĩ Mèo">${meo(t.diem>=5?'vui':'buon')}</button></div></section>
  <div class="hang kh2">${sai.length?`<button class="pri" data-lamsai="${id}">Làm lại ${sai.length} câu sai</button>`:''}<button data-lamlai="${id}">Làm lại cả bài</button>${b.kieu==='thi'?'<a class="btn" href="#thi-thu">Chọn đề khác</a>':'<a class="btn" href="#lo-trinh">Về lộ trình</a>'}</div>
  ${top.length?`<section class="kh cum bai"><h2>Phần cần đọc lại</h2><ul style="margin:0;padding-left:22px">${top.map(x=>`<li>${nguon(x.q)}: sai ${x.n} câu</li>`).join('')}</ul></section>`:''}
  <section class="kh cum"><h2>Đúng theo độ khó</h2><div class="luoi2">${[1,2,3].map(m=>{const l=R.filter(x=>x.q.m===m);return l.length?`<div><p>${nhMuc(m)}</p>${vach(l.filter(x=>x.a===x.q.c).length,l.length,'Đúng')}</div>`:''}).join('')}</div></section>
  ${bai.length>1?`<section class="kh cum"><h2>Đúng theo từng bài</h2><div class="luoi2">${bai.map(n=>{const l=R.filter(x=>x.q.b===n);return`<div><p><strong>Bài ${n}.</strong> ${esc(BAI[n-1].t)}</p>${vach(l.filter(x=>x.a===x.q.c).length,l.length,'Đúng')}</div>`}).join('')}</div></section>`:''}
  <section class="kh"><div class="hang giua"><h2>Chữa từng câu</h2><label class="hang">Hiện <select id="lockq"><option value="sai">Câu sai và bỏ trống (${sai.length})</option><option value="het">Tất cả (${R.length})</option></select></label></div>
  <div class="ds">${ds.map(x=>`<article><p class="the">Câu ${x.k+1} · ${nhan(x.q)}${x.a<0?' · Bỏ trống':''}</p><p class="hoi">${esc(x.q.q)}</p><div class="pa">${phuongan(x.q,x.o,x.a,1)}</div>${giai(x.q,x.o)}${nutsao(x.q)}</article>`).join('')||'<p>Không có câu nào.</p>'}</div></section>`}

// ---- Ngân hàng câu hỏi ----
const L={bai:'',muc:'',loai:'',tim:'',so:'20',trang:0,mo:0};
const bo=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
function locra(){const t=bo(L.tim.trim());return IDS.filter(i=>{const q=Q[i],c=S.cau[i];if(L.bai==='A'||L.bai==='B'){if(BAI[q.b-1].ph!==L.bai)return}else if(L.bai&&q.b!=L.bai)return;
  if(L.muc&&q.m!=L.muc)return;if(L.loai==='chua'&&c||L.loai==='sai'&&!(c&&!c[2])||L.loai==='sao'&&!S.sao[i]?.v||L.loai==='gt'&&!q.g||L.loai==='nghi'&&q.g!==2)return;return!t||bo(q.q+' '+q.o.join(' ')).includes(t)})}
const opt=(l,v)=>l.map(([a,b])=>`<option value="${a}" ${String(v)===String(a)?'selected':''}>${esc(b)}</option>`).join('');
const vNh=()=>`<h1>Ngân hàng ${ngan(IDS.length)} câu hỏi</h1><p class="mut kh2 bai">Câu hỏi soạn theo từng phần của giáo trình, phủ cả ${BAI.length} bài. Có ${ngan(IDS.filter(i=>Q[i].m===1).length)} câu dễ, ${ngan(IDS.filter(i=>Q[i].m===2).length)} câu trung bình, ${ngan(IDS.filter(i=>Q[i].m===3).length)} câu khó.</p><p class="mut kh2 bai">Dễ là nhớ lại một ý. Trung bình là phân biệt các ý gần nhau, nhớ con số. Khó là câu hỏi ngược, số liệu dễ lẫn, tình huống và tính toán. Khi luyện, đáp án và giải thích hiện ngay sau mỗi câu.</p>
  <div class="o nen kh2 cum"><div class="loc"><label class="f">Bài<select data-l="bai">${opt([['','Tất cả các bài'],['A',tieude.A],['B',tieude.B],...BAI.map(b=>[b.n,`Bài ${b.n}: ${b.t}`])],L.bai)}</select></label>
  <label class="f">Mức độ<select data-l="muc">${opt([['','Mọi mức'],[1,'Dễ'],[2,'Trung bình'],[3,'Khó']],L.muc)}</select></label>
  <label class="f">Loại câu<select data-l="loai">${opt([['','Mọi câu'],['chua','Chưa làm'],['sai','Lần cuối làm sai'],['sao','Đã lưu']],L.loai)}</select></label>
  <label class="f">Tìm trong câu hỏi<input data-l="tim" type="search" value="${esc(L.tim)}" placeholder="Ví dụ: Aminazin"></label>
  <label class="f">Số câu mỗi lượt<select data-l="so">${opt([[10,'10 câu'],[20,'20 câu'],[30,'30 câu'],[50,'50 câu'],[0,'Tất cả']],L.so)}</select></label></div><div class="hang" id="nutluyen"></div></div><section class="kh" id="dsnh"></section>`;
function veNh(){const l=locra(),n=+L.so||l.length;$('#nutluyen').innerHTML=l.length?`<button class="pri" data-luyen>Luyện ${Math.min(n,l.length)} câu ngẫu nhiên</button><span class="mut">Có ${ngan(l.length)} câu phù hợp</span>`:'<span>Không có câu nào phù hợp. Thử bỏ bớt điều kiện lọc.</span>';
  const T=Math.ceil(l.length/20);L.trang=Math.min(L.trang,Math.max(0,T-1));const p=l.slice(L.trang*20,L.trang*20+20);
  $('#dsnh').innerHTML=l.length?`<div class="hang giua"><h2>Xem câu hỏi</h2><button data-hien>${L.mo?'Ẩn đáp án':'Hiện đáp án'}</button></div><div class="ds">${p.map(i=>{const q=Q[i],c=S.cau[i];return`<article><p class="the">${nhan(q)}${c?` · Đúng ${c[0]}, sai ${c[1]} lần`:' · Chưa làm'}</p><p class="hoi">${esc(q.q)}</p><div class="pa">${q.o.map((x,k)=>k).map(k=>thutu(q,k)).map((o,k)=>`<div class="p ${L.mo&&o===q.c?'dung':''}"><span class="tron">${CH[k]}</span><span>${esc(q.o[o])}</span></div>`).join('')}</div>${L.mo?giai(q,[0,1,2,3].map(k=>thutu(q,k)).join('')):''}${nutsao(q)}</article>`}).join('')}</div>
  <div class="hang giua kh2"><button data-tr="-1" ${L.trang?'':'disabled'}>Trang trước</button><span class="mut">Trang ${L.trang+1}/${T}</span><button data-tr="1" ${L.trang<T-1?'':'disabled'}>Trang sau</button></div>`:''}
// thứ tự cố định khi xem danh sách, để đáp án không luôn nằm ở ô A
const thutu=(q,k)=>q.x?k:(k+(parseInt(q.id.slice(-3),16)||0))%4;

// ---- Thi thử ----
const C={pham:'',muc:'',n:'50',phut:'50'};
const vThi=()=>{const l=Object.entries(S.bl).filter(([,b])=>b.v.kieu==='thi').sort((a,b)=>b[1].at-a[1].at),r=S.run.v;
  return`<h1>Thi thử</h1><p class="mut kh2 bai">Làm như thi thật: có đồng hồ, chỉ chấm sau khi nộp. Có thể thoát ra rồi quay lại, đồng hồ vẫn chạy.</p>${r?.kieu==='thi'?`<p class="ghi hang giua kh2"><span>Đang làm dở: ${esc(r.ten)}</span><a class="btn pri" href="#lam">Làm tiếp</a></p>`:''}
  <section class="kh cum"><h2>${DE.length} đề soạn sẵn, mỗi đề 50 câu trong 50 phút</h2><p class="mut">Đề nào cũng có câu của cả hai phần. Các đề không trùng câu, làm hết là gần như phủ hết ngân hàng. Chưa biết số câu và thời gian của đề thật, có thể chỉnh ở phần Tự tạo đề.</p><div class="des">${DE.map((d,i)=>{const k=l.filter(([,b])=>b.v.de===i).map(([,b])=>tinh(b.v).diem);return`<button data-de="${i}"><span>Đề ${i+1}</span><small>${k.length?`Cao nhất ${so(Math.max(...k))}`:'Chưa làm'}</small></button>`}).join('')}</div></section>
  <section class="kh cum"><h2>Tự tạo đề</h2><div class="o nen cum"><div class="loc"><label class="f">Phạm vi<select data-c="pham">${opt([['','Cả hai phần'],['A',tieude.A],['B',tieude.B]],C.pham)}</select></label><label class="f">Mức độ<select data-c="muc">${opt([['','Mọi mức'],['1','Chỉ câu dễ'],['2','Chỉ câu trung bình'],['3','Chỉ câu khó'],['23','Trung bình và khó']],C.muc)}</select></label><label class="f">Số câu<select data-c="n">${opt([20,30,40,50,60,80,100].map(x=>[x,x+' câu']),C.n)}</select></label><label class="f">Thời gian<select data-c="phut">${opt([15,20,30,45,50,60,90,120].map(x=>[x,x+' phút']),C.phut)}</select></label></div><div><button class="pri" data-tao>Tạo đề và bắt đầu</button></div></div></section>
  <section class="kh cum"><h2>Các bài đã thi</h2>${l.length?`<div>${l.map(([i,b])=>{const t=tinh(b.v);return`<div class="viec"><div><strong>${esc(b.v.ten)}: ${so(t.diem)} điểm</strong><p class="mut">${vn(iso(new Date(b.at)))}, đúng ${t.d}/${t.n} câu, ${mm(b.v.gi)}</p></div><a class="btn" href="#kq-${i}">Xem bài chữa</a></div>`}).join('')}</div>`:trong('Chưa có bài nào. Nên thi thử lần đầu khi đã học xong khoảng 4 bài.')}</section>`};
function taoDe(ids,n){const g={};tron(ids).forEach(i=>(g[Q[i].b]??=[]).push(i));const v=[];for(const k in g)g[k].forEach((i,j)=>v.push([(j+Math.random())/g[k].length,i]));return tron(v.sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]))}

// ---- Câu sai ----
const vSai=()=>{const y=yeu(),h=han(),s=sao(),m={};y.forEach(i=>{const k=Q[i].b+'-'+Q[i].s;(m[k]??=[]).push(i)});const g=Object.values(m).sort((a,b)=>b.length-a.length);
  return`<h1>Sổ câu sai</h1><p class="mut kh2 bai">Câu làm sai tự vào đây và quay lại sau 1, 2, 4, 7 ngày. Làm đúng 3 lần vào đúng lịch thì câu được gạch khỏi sổ.</p>
  <div class="luoi2 kh2"><div class="o cum"><p><span class="so" style="font-size:40px">${h.length}</span> câu đến hạn hôm nay</p><div><button class="pri" data-go="han" ${h.length?'':'disabled'}>Ôn câu đến hạn</button></div></div><div class="o cum"><p><span class="so" style="font-size:40px">${y.length}</span> câu trong sổ</p><div><button data-go="yeu" ${y.length?'':'disabled'}>Ôn tất cả</button></div></div><div class="o cum"><p><span class="so" style="font-size:40px">${s.length}</span> câu tự lưu</p><div><button data-go="sao" ${s.length?'':'disabled'}>Ôn câu đã lưu</button></div></div></div>
  <section class="kh cum"><h2>Phần hay sai</h2>${g.length?`<div>${g.slice(0,15).map(l=>`<div class="viec"><div>${nguon(Q[l[0]])}<p class="mut">${l.length} câu đang sai</p></div><button data-nhom="${Q[l[0]].b}-${Q[l[0]].s}">Ôn các câu này</button></div>`).join('')}</div>`:trong('Chưa có câu sai nào. Làm câu hỏi ở bài học hoặc thi thử để bắt đầu.')}</section>`};

// ---- Điều hướng ----
const view=()=>location.hash.slice(1)||'lo-trinh';let truoc='',toi='';
function render(giu){const v=view();let m;clearInterval(dong);if(giu)app.classList.remove('vao');
  app.innerHTML=(m=v.match(/^bai-(\d+)$/))&&BAI[m[1]-1]?vMot(+m[1]):(m=v.match(/^kq-(\w+)$/))?vKq(m[1]):(m=v.match(/^so-do(?:-(\d+))?$/))&&(!m[1]||BAI[m[1]-1])?vSd(+m[1]||0):v==='bai-hoc'?vBai():v==='ngan-hang'?vNh():v==='thi-thu'?vThi():v==='cau-sai'?vSai():v==='lam'?vLam():vLo();
  xemSd?.disconnect();if(v.startsWith('so-do')){(xemSd=new ResizeObserver(veDay)).observe($('.cay'));xemSd.observe($('.sodo'));veDay()}
  if(v==='ngan-hang')veNh();if(v.startsWith('kq-')&&$('#lockq'))$('#lockq').value=locKq==='het'?'het':'sai';
  const g=v.startsWith('so-do')?'so-do':v.startsWith('bai-')?'bai-hoc':v.startsWith('kq-')?'thi-thu':v;$$('nav a').forEach(a=>a.getAttribute('href')==='#'+g?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const r=S.run.v;if(r?.het){const f=()=>{const s=(r.het-Date.now())/1e3;if(s<=0){clearInterval(dong);nop(2);return}const e=$('#gio');if(e)e.textContent=mm(s)};if(r.het<=Date.now())setTimeout(()=>S.run.v===r&&nop(2));else dong=setInterval(f,1000)}
  if(!giu&&truoc!==v){scrollTo(0,0);app.focus({preventScroll:true});app.classList.remove('vao');void app.offsetWidth;app.classList.add('vao')}truoc=v;if(toi){$('#'+toi)?.scrollIntoView();toi=''}}
addEventListener('hashchange',()=>{if(view().startsWith('kq-'))locKq='sai';render()});
const lay=(ten,ids,them)=>mo(ten,ids,'luyen',0,them);
document.addEventListener('click',async e=>{const b=e.target.closest('[data-toi],button');if(!b)return;const d=b.dataset;
  if(d.toi){toi=d.toi;if(b.getAttribute('href')==='#'+view()){e.preventDefault();$('#'+toi)?.scrollIntoView();toi=''}return}
  if(d.pa!==undefined)chon(+d.pa);else if(d.buoc)sang(S.run.v.cur+ +d.buoc);else if(d.cau)sang(+d.cau);
  else if('nop'in d)nop();else if('co'in d){const r=S.run.v,i=r.ids[r.cur];r.co[i]?delete r.co[i]:r.co[i]=1;setRun(r);render(1)}
  else if(d.muc){const[n,i,k]=d.muc.split('-'),l=theoMuc(BAI[n-1].s[i].q);lay(`Bài ${n}: ${BAI[n-1].s[i].t}${k?`, câu ${MUC[k].toLowerCase()}`:''}`,k?tron(l[k-1]):l.flatMap(tron))}
  else if(d.cabai)lay(`Cả bài ${d.cabai}`,theoMuc(cua(+d.cabai)).flatMap(tron),{bai:+d.cabai});
  else if(d.on)lay(`Ôn bài ${d.on}`,uu(cua(+d.on)).slice(0,15),{onb:+d.on});
  else if('meo'in d){const e=b.getBoundingClientRect();no(e.left+e.width/2,e.top+e.height/2,18);b.classList.remove('nhay');void b.offsetWidth;b.classList.add('nhay')}
  else if(d.xong){const n=+d.xong;if(!S.hoc[n]?.v){const e=b.getBoundingClientRect();no(e.left+e.width/2,e.top,30)}put('hoc',n,S.hoc[n]?.v?'':iso());render(1);toast(S.hoc[n].v?`Đã đánh dấu học xong bài ${n}.`:`Đã bỏ đánh dấu bài ${n}.`)}
  else if(d.sd)moNhanh(d.sd);else if(d.sdhet)$$('.nhanh').forEach(n=>moNhanh(n.dataset.n,d.sdhet==='1'));
  else if(d.sdco){coSd=Math.min(1.5,Math.max(.6,coSd+ +d.sdco));$('.cay').style.fontSize=16*coSd+'px';veDay()}
  else if(d.go){const l={han,yeu,sao}[d.go]();lay({han:'Câu sai đến hạn',yeu:'Tất cả câu sai',sao:'Câu đã lưu'}[d.go],tron(l))}
  else if(d.nhom){const[n,i]=d.nhom.split('-').map(Number);lay(`Câu sai bài ${n}`,tron(yeu().filter(x=>Q[x].b===n&&Q[x].s===i)))}
  else if('luyen'in d){const l=locra(),n=+L.so||l.length;lay('Luyện tập',tron(l).slice(0,n))}
  else if('hien'in d){L.mo=!L.mo;veNh()}else if(d.tr){L.trang+=+d.tr;veNh();$('#dsnh').scrollIntoView()}
  else if(d.de)mo('Đề '+(+d.de+1),DE[d.de],'thi',50,{de:+d.de});
  else if('tao'in d){const l=taoDe(IDS.filter(i=>(!C.pham||BAI[Q[i].b-1].ph===C.pham)&&(!C.muc||C.muc.includes(Q[i].m))),+C.n);mo(`Đề tự tạo ${l.length} câu`,l,'thi',+C.phut)}
  else if(d.lamsai){const x=S.bl[d.lamsai].v;lay('Làm lại câu sai',tron(x.ids.filter((i,k)=>Q[i]&&x.a[k]!==Q[i].c)))}
  else if(d.lamlai){const x=S.bl[d.lamlai].v;x.kieu==='thi'?mo(x.ten,x.ids,'thi',Math.max(10,x.ids.length),x.de===null?{}:{de:x.de}):lay(x.ten,tron(x.ids))}
  else if(d.sao){const i=d.sao;put('sao',i,S.sao[i]?.v?0:1);b.textContent=S.sao[i].v?'Bỏ lưu câu này':'Lưu câu này';b.setAttribute('aria-pressed',!!S.sao[i].v)}
  else if(d.ai)hoiAi(b,Q[d.ai])});
const uu=l=>tron(l).sort((a,b)=>diemuu(a)-diemuu(b)),diemuu=i=>{const c=S.cau[i];return!c?1:c[2]?2:0};
async function hoiAi(b,q){const t=b.parentElement.querySelector('.tl');b.disabled=true;t.textContent='Đang hỏi Claude.';
  try{const r=await ask(`Bạn là giảng viên môn Phục hồi chức năng dựa vào cộng đồng cho sinh viên cao đẳng ngành Kỹ thuật vật lý trị liệu, phục hồi chức năng ở Việt Nam. Giải thích câu trắc nghiệm sau bằng tiếng Việt, dễ hiểu, dưới 180 chữ, văn bản thuần, không dùng ký hiệu Markdown. Nêu vì sao đáp án đúng, vì sao từng phương án khác không đúng, và một cách để nhớ. Theo giáo trình thì đáp án đúng là đáp án cho sẵn; nếu thực tế đã thay đổi thì nói rõ.\n\nCâu hỏi: ${q.q}\nCác phương án: ${q.o.join(' | ')}\nĐáp án đúng: ${q.o[q.c]}\nGiải thích ngắn: ${q.e}`,{onText:({text})=>t.textContent=text});t.textContent=r.text;b.hidden=true}
  catch(e){t.textContent=e?.code==='rate_limited'?'Đã hỏi quá nhiều lần. Chờ một lúc rồi thử lại.':'Chưa hỏi được Claude. Phần giải thích phía trên vẫn dùng được.';b.disabled=false}}
document.addEventListener('input',e=>{const k=e.target.dataset?.l;if(k){L[k]=e.target.value;L.trang=0;veNh()}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset?.c)C[t.dataset.c]=t.value;if(t.id==='chonsd')location.hash='so-do'+(t.value?'-'+t.value:'');if(t.id==='lockq'){locKq=t.value;render(1)}
  if(t.id==='ngaythi'){S.exam={v:t.value,at:Date.now()};save();render(1);toast(t.value?'Đã chia lại lịch theo ngày thi.':'Đã bỏ ngày thi.')}});
document.addEventListener('keydown',e=>{if(view()!=='lam'||!S.run.v||e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT/.test(e.target.tagName))return;const r=S.run.v,k='1234'.indexOf(e.key)>=0?'1234'.indexOf(e.key):'abcd'.indexOf(e.key.toLowerCase());
  if(e.key.length===1&&k>=0)chon(+r.ord[r.ids[r.cur]][k]);else if(e.key==='ArrowRight')sang(r.cur+1);else if(e.key==='ArrowLeft')sang(r.cur-1)});
const start=()=>render();window.claude?.hot?.snapshot?.(()=>({}));window.claude?.hot?.ready?window.claude.hot.ready(start):start();
}
