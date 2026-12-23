// Staging is a transaction. All plan, export and strategy objects stay untouched until commit.
function inside37(el,e){
 const r=el.getBoundingClientRect();
 return r.width>0&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom
}
function begin37(id){buffer37.open(id)}
// Clockwise in the floor's X-right, Y-up frame. Rotate the upper box in
// the lower box's local frame, including non-centred and crosswise stacks.
function quarter38(p){
 const q={...p,l:p.w,w:p.l,r:!p.r};
 if(p.a.length===2){
  const top=layer24(p,p.a[1]);
  q.u=!top.r;q.ox=p.oy||0;q.oy=p.l-(p.ox||0)-top.l
 }
 return q
}
function changed38(a,b){
 return a.x!==b.x||a.y!==b.y||!!a.r!==!!b.r||!!a.u!==!!b.u||
  (a.ox||0)!==(b.ox||0)||(a.oy||0)!==(b.oy||0)
}
function denied38(p){
 for(const i of p.a){
  const m=committed22.get(i),label=label19(i)+'#';
  if(!can(i,0))return label+' 不允许水平旋转。';
  if(!m||m.snap29)continue;
  if(m.acts.includes('pin'))return label+' 已锁定位置。';
  if(m.acts.includes('turn')||m.acts.includes('straight'))return label+' 已指定摆放方向，请先更改标注。'
 }
 if(p.l>W)return '旋转后宽 '+fmt(p.l)+' mm，超过柜宽 '+fmt(W)+' mm。';
 return ''
}
const buffer37=(()=>{
 const board=$('board37'),floor=$('floor37'),rack=$('rack37'),bay=$('bay37'),pick=$('bins37');
 let s,history,drag,original;
 const type=n=>type25(choice,n);
 const active=()=>s.bins[s.n];
 const held=id=>s.tray.find(t=>t.p.id===id);
 const selected=()=>held(s.focus)?.p||active().find(p=>p.id===s.focus);
 const locked=p=>p.a.some(i=>{let m=committed22.get(i);return m&&!m.snap29&&m.acts.includes('pin')});
 const dim=p=>[p.l,p.w,p.h].join(' × ')+' mm';
 function say(text,bad=false){$('msg37').textContent=text;$('msg37').className=bad?'bad37':''}
 function open(id,rotate=false){
  if(!project||!final22()||working22||busy27||board.open)return;
  if(pending22.size){alert('请先确认或取消暂存标注，再手动排箱。');return}
  stop();if(modal22.open)modal22.close();if(dialog.open)dialog.close();
  s={n:bin,bins:choice.bins,tray:[],focus:null};history=[];original=positions22(s.bins);
  board.showModal();
  if(rotate){s.focus=id;render();turn()}
  else if(id)park(id);else render()
 }
 function verify(q,A,n){
  if(q.h>H)return '总高 '+q.h+' mm，超过 '+type(n)+' 柜高 '+H+' mm。';
  if(q.x<0||q.y<0||q.x+q.l>L||q.y+q.w>W)return '超出可用范围，柜门需留 100 mm。';
  const other=A.find(r=>r.id!==q.id&&dx(q,r)&&dy(q,r));
  if(other)return '与 '+name(other.a)+' 重叠，请换个空位。';
  for(const i of q.a){
   const m=committed22.get(i);
   if(m?.acts.includes('bin')&&m.targetBin!==n)return '已指定放在第 '+(m.targetBin+1)+' 柜。'
  }
  return ''
 }
 function problem(){
  if(s.tray.length)return '还有 '+s.tray.length+' 组未放回。拖入柜内，或选中后点击「放入当前柜」。';
  const marks=new Map([...committed22].filter(([,m])=>!m.snap29));
  for(let [n,A] of s.bins.entries()){
   if(!A.length)continue;
   let why=under25(type(n),()=>{
    const loose=A.find(p=>!align24(p,A,true));
    if(loose)return name(loose.a)+' 上箱缺少贴靠，请调整位置。';
    if(!valid24(A))return '请检查尺寸、方向和叠放限制。';
    if(!limit25(A,n,marks)){
     const conflict=[...marks].find(([id,m])=>!limit25(A,n,new Map([[id,m]])));
     return (conflict?label19(conflict[0])+'# ':'')+'与已确认标注冲突。'
    }
   });
   if(why)return '第 '+(n+1)+' 柜：'+why
  }
  return ''
 }
 function render(msg='',bad=false){
  let {n,bins,tray}=s,p=selected(),t=held(s.focus);
  pick.replaceChildren(...bins.map((A,i)=>new Option('第 '+(i+1)+' 柜 · '+type(i)+' · '+pieces(A).length+' 箱',i)));
  pick.value=String(n);
  const num=tray.reduce((a,t)=>a+t.p.a.length,0);
  $('count37').textContent='策略 '+strategy27+'　已入柜 '+(B.length-num)+' / '+B.length+' 箱';
  $('held37').textContent=tray.length+' 组 · '+num+' 箱';
  under25(type(n),()=>{
   floor.innerHTML=diagram(s);
   floor.firstChild.classList.toggle('tiny37',L<6000);
   for(const q of active())if(!align24(q,active(),true))floor.querySelector('[data-box="'+q.id+'"]').classList.add('lost37')
  });
  $('info37').textContent=p?name(p.a)+'　'+dim(p)+(t?'　来自第 '+(t.n+1)+' 柜':'　X '+p.x+' / Y '+p.y)+(locked(p)?' · 已锁定':''):'拖动箱体调整位置，或点选后移到临时区。';
  $('out37').hidden=!!t;$('out37').disabled=!p||locked(p);
  const reason=p?denied38(p):'请先选中箱体。';
  $('turn38').disabled=!!reason;
  $('turn38').title=reason||'水平顺时针旋转 90°，快捷键 R';
  $('turn38').textContent=p?.a.length>1?'整组旋转 90°':'旋转 90°';
  if(p&&reason)$('info37').textContent+='　'+reason;
  $('auto37').hidden=$('back37').hidden=!t;
  $('undo37').disabled=!history.length;
  rack.innerHTML=tray.map(({p,n})=>{
   const scale=40/Math.max(p.l,p.w);
   return '<button class="'+(p.a.length>1?'pair37':'')+'" data-tray="'+p.id+'" aria-pressed="'+(s.focus===p.id)+'"><i style="width:'+Math.max(4,p.l*scale)+'px;height:'+Math.max(4,p.w*scale)+'px"></i><b>'+safe(name(p.a))+' · 第 '+(n+1)+' 柜</b><small>'+dim(p)+'</small></button>'
  }).join('');
  if(t)rack.querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'});
  const why=problem();
  $('apply37').disabled=!!why||!history.length;
  say(msg||why||(history.length?'调整完成后将复核全单。':'可连续暂放多组，再切换到目标货柜。'),bad||(!msg&&!!why&&!num))
 }
 function change(next,msg=''){
  history.push(s);s=next;render(msg)
 }
 function park(id){
  const p=active().find(p=>p.id===id);
  if(!p)return;
  if(locked(p))return render(name(p.a)+' 已锁定，请先解除锁定。',true);
  change({...s,focus:id,bins:s.bins.map((A,i)=>s.n===i?A.filter(q=>q!==p):A),tray:[...s.tray,{p,initial:p,n:s.n}]})
 }
 function place(q,n,msg=''){
  const error=under25(type(n),()=>verify(q,s.bins[n],n));
  if(error)return say(error,true);
  const here=s.bins[n].find(p=>p.id===q.id);
  if(here&&!changed38(here,q))return render('已贴靠，位置没有改变。');
  if(!here&&!held(q.id))return;
  change({n,focus:q.id,bins:s.bins.map((A,i)=>n===i?[...A.filter(r=>r.id!==q.id),q]:A),tray:s.tray.filter(t=>t.p.id!==q.id)},msg)
 }
 function turn(){
  const p=selected();if(!p||drag)return;
  const why=denied38(p);if(why)return say(why,true);
  const q=quarter38(p),t=held(p.id);
  if(t)return change({...s,tray:s.tray.map(v=>v===t?{...v,p:q}:v)});
  under25(type(s.n),()=>{
   const A=active(),others=A.filter(v=>v.id!==p.id);
   // Try the original corner first, then nearby edge-aligned positions
   // touching the original footprint. Never shift neighbouring groups.
   const xs=new Set([p.x,0,L-q.l,p.x+p.l-q.l]),ys=new Set([p.y,0,W-q.w,p.y+p.w-q.w]);
   for(const r of others){
    xs.add(r.x+r.l);xs.add(r.x-q.l);ys.add(r.y+r.w);ys.add(r.y-q.w)
   }
   const near=[];
   for(const x of xs)if(x>=0&&x+q.l<=L&&x<p.x+p.l&&x+q.l>p.x)
    for(const y of ys)if(y>=0&&y+q.w<=W&&y<p.y+p.w&&y+q.w>p.y)near.push({...q,x,y});
   const distance=a=>Math.abs(a.x-p.x)+Math.abs(a.y-p.y);
   near.sort((a,b)=>distance(a)-distance(b)||a.x-b.x||a.y-b.y);
   const supported=others.filter(a=>a.a.length>1&&align24(a,A,true));
   for(const r of near){
    if(verify(r,A,s.n))continue;
    const next=[...others,r];
    if(!align24(r,next,true)||supported.some(a=>!align24(a,next,true)))continue;
    return place(r,s.n)
   }
   say('原位附近没有能保持贴靠的旋转空间。请先移到临时区，再旋转放入。',true)
  })
 }
 function options(p){
  const list=[p];
  if($('fit38').checked&&!denied38(p)){
   const right=quarter38(p);list.push(right);
   if(p.a.length===2){
    const left=quarter38(quarter38(right));
    if(changed38(right,left))list.push(left)
   }
  }
  return list
 }
 function fitError(q,A,n){
  const why=verify(q,A,n);if(why)return why;
  const next=[...A.filter(v=>v.id!==q.id),q];
  if(!align24(q,next,true))return '上箱缺少贴靠，请换一个空位。';
  for(const i of q.a){
   const m=committed22.get(i);
   if(!m||m.snap29)continue;
   const acts=m.acts.filter(k=>k!=='near'||next.some(r=>r.a.includes(m.mate)));
   if(!limit25(next,n,new Map([[i,{...m,acts}]])))return label19(i)+'# 与已确认标注冲突。'
  }
  return ''
 }
 // Candidate edges include both sides of each gap, even when the pointer
 // is off-centre. During drag only consider a footprint under the pointer.
 function fitAt(p,point){
  const A=active(),n=s.n;
  const edges=(k,len,max,cursor)=>{
   const values=new Set([0,max-p[len]]);
   for(const r of A)if(r.id!==p.id){
    values.add(r[k]+r[len]);values.add(r[k]-p[len])
   }
   return [...values].filter(v=>v>=0&&v+p[len]<=max&&
     (!point||v<=cursor&&v+p[len]>=cursor)).sort((a,b)=>a-b)
  };
  const xs=edges('x','l',L,point?.x),ys=edges('y','w',W,point?.y);
  for(const x of xs)for(const y of ys){
   const q={...p,x,y};
   if(!fitError(q,A,n))return q
  }
 }
 const turned=(p,q)=>!!p.r!==!!q.r;
 const autoText=q=>name(q.a)+' 已自动旋转 90° · '+dim(q);
 function auto(){
  const t=held(s.focus);if(!t)return;
  const p=t.p,n=s.n;
  under25(type(n),()=>{
   for(const variant of options(p)){
    const q=fitAt(variant);
    if(q)return place(q,n,turned(p,q)?autoText(q):'')
   }
   say(verify({...p,x:0,y:0},[],n)||'找不到符合尺寸、贴靠和标注要求的空位，请腾位或换柜。',true)
  })
 }
 function dropFit(d,cursor){
  const p=d.p,A=active(),n=s.n;
  let first;
  for(const variant of options(p)){
   const preserve=!d.from&&variant===p;
   const x=cursor.x-(preserve?d.grabX:variant.l/2);
   const y=cursor.y-(preserve?d.grabY:variant.w/2);
   const a=Math.max(0,Math.min(L-variant.l,x)),b=Math.max(0,Math.min(W-variant.w,y));
   const res=snap29(variant,A,n,a,b,fitError);
   if(!res.error)return res;
   first??=res;
   const q=fitAt(variant,cursor);
   if(q)return {q}
  }
  return first
 }
 function commit(){
  if(drag||!history.length)return;
  const error=problem();if(error)return say(error,true);
  const keep=s.bins.map((A,i)=>A.length?i:-1).filter(i=>i>=0);
  const bins=keep.map(i=>s.bins[i]),types=keep.map(type),last=bins.at(-1);
  if(!bins.length)return;
  const base={...choice,types,tail:[{type:types.at(-1),A:last,split:[],reason:'手动排箱后保留当前柜型'}]};
  const result=rebuild29(base,bins,{title:'手动排箱',cross:null,check30:null,trace31:null,fill33:null,passes34:[],manual37:true,reduced:types.at(-1)!==project.type,grade25:['20GP','40GP','40HQ'].indexOf(types.at(-1))});
  if(!checkAll25(result))return say('全单复查未通过，请检查箱号、叠放和柜内位置。',true);
  const pos=positions22(result.bins),marks=new Map(committed22),learn=[];
  let count=0;
  for(const [i,m] of marks){
   if(m.snap29&&!same22(pos.get(i),m.pin))marks.delete(i)
  }
  for(const [id,p] of pos){
   if(p.k)continue;
   const prev=original.get(id);
   if(prev.n===keep[p.n]&&!changed38(prev.base,p.base))continue;
   count++;
   if(prev.n===keep[p.n])learn.push([prev.base,delta29(prev,p)]);
   const first=p.a.find(i=>!marks.has(i));
   if(first)marks.set(first,{snap29:true,text:'手动排箱 · 柜 '+(p.n+1)+' · '+p.x+' / '+p.y,acts:['pin'],pin:pos.get(first),mate:null,targetBin:null})
  }
  if(!bins.every((A,n)=>limit25(A,n,marks)))return say('调整后的柜号或箱位与原有标注冲突，请先核对锁定和指定柜号。',true);
  if(!count){board.close();return}
  if(keep.length!==s.bins.length&&!confirm('第 '+s.bins.map((A,i)=>A.length?null:i+1).filter(Boolean).join('、')+' 柜已空。完成后将移除空柜并顺序编号，是否继续？'))return;
  const before=before22(),target=Math.max(0,keep.indexOf(s.n));
  committed22=marks;choice=result;choices={...choices,tries:[result],best:result};
  past22.push(before);revision22++;learn29(before,learn);
  report22='手动调整 '+count+' 组，全单 '+B.length+' 箱复核通过。';
  board.close();show22(target)
 }
 function cancel(){
  if(drag)return end(null,true);
  if(!history.length||confirm('放弃本次手动调整，恢复打开前的排法？'))board.close()
 }
 function select(id){s={...s,focus:id};render()}
 function point(e){
  return new DOMPoint(e.clientX,e.clientY).matrixTransform(floor.firstChild.getScreenCTM().inverse())
 }
 function capture(e){
  const el=e.target.closest('[data-tray],[data-box]');
  if(!el||!e.isPrimary||drag||e.button!==0)return;
  const from=!!el.dataset.tray,id=+(el.dataset.tray||el.dataset.box),p=from?held(id)?.p:active().find(q=>q.id===id);
  if(!p||locked(p))return;
  drag={p,from,el,id:e.pointerId,at:point(e),cx:e.clientX,cy:e.clientY};
  el.setPointerCapture(e.pointerId)
 }
 function track(e){
  const d=drag;if(!d||e.pointerId!==d.id)return;
  if(!d.moving&&Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<5)return;
  e.preventDefault();d.moving=true;
  const p=d.p;
  d.el.classList.add('lift37');
  floor.querySelector('#ghost37')?.remove();
  d.park=!d.from&&inside37(bay,e);
  bay.classList.toggle('hot37',d.park);
  d.q=null;
  if(d.park)return say('松手暂放 '+name(p.a)+'，叠箱保持整组。');
  if(!inside37(floor,e))return say('请拖到柜内空位'+(d.from?'。':'或下方临时区。'));
  under25(type(s.n),()=>{
   const v=point(e),u=1020/(L+100),bottom=264+Math.max(0,W*u-199);
   d.grabX=(d.at.x-48)/u-p.x;d.grabY=(bottom-d.at.y)/u-p.y;
   const {q,error}=dropFit(d,{x:(v.x-48)/u,y:(bottom-v.y)/u});
   if(!error)d.q=q;
   const auto=turned(p,q),stroke=error?'#bf3b30':auto?'#087363':'#0766ba';
   const label=safe(name(q.a)+(auto?' · 90°':''));
   const top=q.a.length===2?layer24(q,q.a[1]):null;
   const upper=top?'<g stroke-dasharray="5 3">'+rect(48+top.x*u,bottom-(top.y+top.w)*u,top.l*u,top.w*u,'none',stroke,2)+'</g>':'';
   floor.firstChild.insertAdjacentHTML('beforeend','<g id="ghost37" opacity=".84">'+rect(48+q.x*u,bottom-(q.y+q.w)*u,q.l*u,q.w*u,error?'#ffd8d4':auto?'#afe9dc':'#acd8ff',stroke,3)+upper+txt(48+(q.x+q.l/2)*u,bottom-(q.y+q.w/2)*u,label,Math.min(19,q.w*u*.55,q.l*u/label.length),stroke,700)+'</g>');
   say(error||(auto?'自动旋转 90° · ':'')+name(p.a)+'　X '+q.x+' / Y '+q.y+' mm · 松手放入第 '+(s.n+1)+' 柜',!!error)
  })
 }
 function end(e,cancelled){
  const d=drag;if(!d||e&&d.id!==e.pointerId)return;
  if(!cancelled&&d.moving)track(e);
  drag=null;d.el.classList.remove('lift37');bay.classList.remove('hot37');
  floor.querySelector('#ghost37')?.remove();
  if(d.el.hasPointerCapture(d.id))d.el.releasePointerCapture(d.id);
  if(cancelled)return render('已取消拖动。');
  if(!d.moving)return select(d.p.id);
  if(d.park)park(d.p.id);
  else if(d.q)place(d.q,s.n,turned(d.p,d.q)?autoText(d.q):'')
 }
 board.addEventListener('pointerdown',capture);
 board.addEventListener('pointermove',track);
 board.addEventListener('pointerup',e=>end(e,false));
 for(const k of ['pointercancel','lostpointercapture'])board.addEventListener(k,e=>end(e,true));
 window.addEventListener('blur',()=>end(null,true));
 window.addEventListener('beforeunload',e=>{if(board.open&&history.length){e.preventDefault();e.returnValue=''}});
 board.addEventListener('click',e=>{
  e.stopPropagation();
  const t=e.target.closest('[data-tray],[data-box]');
  if(t&&!e.detail)select(+(t.dataset.tray||t.dataset.box))
 });
 board.onkeydown=e=>{
  if(e.key.toLowerCase()==='r'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&e.target!==pick){
   e.preventDefault();turn();return
  }
  if(e.key==='Escape'){e.preventDefault();cancel()}
  if((e.key===' '||e.key==='Enter')&&e.target.dataset.box){e.preventDefault();select(+e.target.dataset.box)}
 };
 board.oncancel=e=>{e.preventDefault();cancel()};
 board.onclose=()=>{s=history=original=drag=null;floor.replaceChildren();rack.replaceChildren()};
 pick.onchange=()=>{s={...s,n:+pick.value,focus:held(s.focus)?s.focus:null};render()};
 $('undo37').onclick=()=>{if(history.length){s=history.pop();render()}};
 $('out37').onclick=()=>park(s.focus);
 $('back37').onclick=()=>{const t=held(s.focus);if(t)place(t.initial,t.n)};
 $('turn38').onclick=turn;
 $('turnEntry38').onclick=()=>open(positions22(choice.bins).get(editId22).id,true);
 $('auto37').onclick=auto;$('close37').onclick=cancel;$('apply37').onclick=commit;
 $('begin37').onclick=()=>open();
 $('park37').onclick=()=>open(positions22(choice.bins).get(editId22).id);
 return {open}
})();
