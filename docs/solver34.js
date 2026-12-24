let strategy27=1,B,permissions,project,choice,bin=0,L=11700,H=2580,W=2300,box=i=>B[i-1],can=(i,j)=>permissions[i-1][j]===1,name=a=>external19(a)+'#',fmt=String,revision22=1;
const send30=(stage,data)=>self.postMessage({stage,data}),progress27=t=>send30('progress',t);
const ov=(a,l,b,w)=>Math.max(0,Math.min(a+l,b+w)-Math.max(a,b)),dx=(p,q)=>ov(p.x,p.l,q.x,q.l),dy=(p,q)=>ov(p.y,p.w,q.y,q.w);
function near(p,A,z=0){
 let f=p.x===0?1:0,le=p.y===0?1:0,ri=p.y+p.w===W?1:0;
 for(let q of A)if(q!==p&&q.h>z){
 let k=Math.min(1,(q.h-z)/(p.h-z));
 if(q.x+q.l===p.x)f+=dy(p,q)/p.w*k;
 if(q.y+q.w===p.y)le+=dx(p,q)/p.l*k;
 if(p.y+p.w===q.y)ri+=dx(p,q)/p.l*k
 }return [f,Math.max(le,ri)];
}

function gap(p,A,axis){
 let v=p[axis],q0=null;
 for(let q of A)if(p!==q&&(axis==='x'?dy(p,q):dx(p,q))){
 let edge=q[axis]+(axis==='x'?q.l:q.w);
 if(edge<=p[axis]&&p[axis]-edge<v){v=p[axis]-edge;q0=q}
 }return [v,q0?name(q0.a):axis==='x'?'封闭端':'左壁']
}

const clean=v=>String(v??'').trim().replace(/\s+/g,' '), norm=v=>clean(v).normalize('NFKC').toLowerCase().replace(/[\s:._#()（）、/\\-]/g,'');
const safe=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function unpack(n){
 let ids=[];
 for(let part of clean(n).normalize("NFKC").replace(/#/g,'').split(/[,、;\/]+/)){
  part=part.trim();let m=part.match(/^([a-zA-Z]*)(\d+)\s*(?:[-—–~]+|至)\s*([a-zA-Z]*)(\d+)$/);
  if(m&&(!m[3]||m[1]===m[3])){
   let a=+m[2],b=+m[4];if(!Number.isSafeInteger(b)||a>b||b-a>2000)throw Error('箱号范围有误：'+part);
   for(let i=a;i<=b;i++)ids.push(m[1]+String(i).padStart(m[2].startsWith('0')?m[2].length:1,'0'));
  }else if(/^[\w一-鿿.-]{1,20}$/.test(part))ids.push(part);
  else throw Error('箱号无法识别：'+part);
 }
 return ids
}
const defs19={id:/^(箱号|箱编号|箱子编号|包装箱号|箱体编号|箱码|ctn(no|number)?|carton(no|number)?|box(no|number)?)$/,l:/^(箱长|长|长度|length|l)(mm|毫米|cm|厘米)?$/,w:/^(箱宽|宽|宽度|width|w)(mm|毫米|cm|厘米)?$/,h:/^(箱高|高|高度|height|h)(mm|毫米|cm|厘米)?$/,qty:/^(包装数量箱?|箱数|总箱数|数量箱|箱数量|ctnqty|packageqtyctn|数量)$/,prod:/^(品名|产品名称|产品名|货物名称|descriptionchinese|description|product)$/,note:/^(箱内配件备注|备注.*|包装要求|装柜要求|特殊要求|remarks?|notes?)$/,kg:/^(每箱)?(毛重|重量|grossweight|gw)(kgs?ctn|kg|公斤)?$/,rot:/^(是否)?(可以|可|允许)?(水平|z轴)?旋转(90°?)?$/,up:/^(是否)?(可放上层|可做上箱|可放在别箱上|放在别箱上|可上叠)$/,down:/^(是否)?(可做下箱|可承压|允许上压|上面放别箱|可上压)$/,both:/^(是否)?(可以|可|允许)?(堆叠|叠放|叠箱|堆放)$/,proj:/^(项目|项目名|项目名称|工程名称|project(name)?)$/,ord:/^(订单(号|编号|号码)|合同号|pi(号|编号|no|number)?|po(号|编号|no|number)?|order(no|number|id)?)$/,client:/^(客户|客户名称|客户名|customer(name)?|client|buyer)$/};

const ruleHeaders20={
 rot:/^(是否)?(能否|可以|可|允许)?(沿|绕)?(水平|z轴)?(旋转|转向|转)(90[°度]?)?(水平)?$|^rotat(e|able)$/,
 floor:/^(是否)?(必须|只能|须|仅限|需|要求)落地$|^flooronly$/,
 up:/^(是否)?(能否|允许|可以|可)?(放上层|做上箱|放在别箱上|放在其他箱子上|放在其他箱上|作为上箱|放上面|上叠|上层摆放)$/,
 down:/^(是否)?(能否|允许|可以|可)?(做下箱|作为下箱|承压|允许上压|上面放别箱|上压|叠放其他箱子)$|^(顶面|顶部|上面)(是否)?(可否|能否|可以|可|允许)?(放箱|放其他箱子|放别箱|承压|叠放|压箱|压)$/,
 both:/^(是否)?(能否|可以|可|允许)?(堆叠|叠放|叠箱|堆放|堆码)$|^stackable$/,
 note:/^(箱内配件备注|备注.*|包装要求|装柜要求|装箱要求|装柜限制|装箱限制|限制说明|箱单描述|箱体描述|描述|特殊要求|注意事项|remarks?|notes?)$/,
 prod:defs19.prod
};
function rules20(r,start,end){
 let cols=new Map();
 for(let k=start;k<=end;k++)r[k].forEach((v,i)=>{
  for(let [key,re] of Object.entries(ruleHeaders20))if(re.test(norm(v)))cols.set(i,{key,header:clean(v),i});
 });
 return function read20(row,line){
  let entries=[],facts=[[],[],[]],question=[false,false,false],product='';
  for(let {i,key,header} of cols.values()){
   let raw=clean(row[i]);if(!raw)continue;
   let cell=XLSX.utils.encode_cell({r:line-1,c:i});
   entries.push({cell,header,raw,key});
   const add=(f,v)=>facts[f].push({v,cell});
   const record=(f,v)=>{if(f===3){add(1,v);add(2,v)}else add(f,v)};
   let txt=raw.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
   if(key==='prod')product=raw;
   if(!['prod','note'].includes(key)){
    const field={rot:0,up:1,down:2,floor:1,both:3}[key];
    let yes=/^(是|可|可以|允许|能|y|yes|true|1|√|✓|✔)$/.test(txt),no=/^(否|不能|不可|不可以|不允许|禁止|n|no|false|0|×|✗|✘)$/.test(txt);
    if(yes||no){record(field,Number(key==='floor'?no:yes));continue}
   }
   let before=facts.map(a=>a.length);
   for(let t of txt.split(/[;，,、。\/|]+/)){
    t=t.replace(/^(该箱|此箱|本箱|箱子|箱体|要求:|备注:|装柜时|装箱时)/,'').replace(/[!！.]+$/,'');
    if(!t)continue;
    let tested=false;
    function match(f,negative,positive){
     if(negative.test(t)){record(f,0);tested=true}
     else if(positive.test(t)){record(f,1);tested=true}
    }
    match(0,/^((严禁|禁止|不能|不可|不允许|不可以|不准|勿|请勿|不得)(沿|绕)?(水平|z轴)?(旋转|转向|转动|转)(90[°度]?)?|donotrotate|norotation)$/, /^(允许|能|可|可以)(沿|绕)?(水平|z轴)?(旋转|转向|转动|转)(90[°度]?)?$/);
    match(1,/^((只能|必须|须|需|仅可|只可|要求)落地(放置|摆放)?|仅限底层|只做下箱|必须放底层|禁止放上层|不可放上层|不能放在别箱上|flooronly)$/, /^(不必落地|无需落地|不要求落地|(可|能|允许|可以)(做上箱|作为上箱|放在别箱上|放上层|放在其他箱子上|放在其他箱上))$/);
    match(2,/^((上面|上方|顶部|顶面|上层)?(不可|严禁|禁止|不能|不可以|不允许|禁|勿|不得|请勿|怕)(压|上压|重压|压重物|承重|承压|压箱|放箱|放重物|放别箱|放其他箱子|放置重物|堆放)|只做上箱|不可做下箱)$/, /^(顶部|上面|上方|顶面)?(可|可以|允许|能)(上压|压箱|放箱|放别箱|放其他箱子|做下箱|承压)$/);
    match(3,/^((严禁|禁止|不能|不可|不允许|不可以|不得)(堆叠|叠放|叠箱|堆码|叠)|donotstack|nonstackable)$/, /^(可以|可|允许)(堆叠|叠放|叠箱|堆码)$/);
    if(!tested){
     if(/旋转|转向|转90|rotate/.test(t))question[0]=true;
     if(/落地|底层|上箱/.test(t))question[1]=true;
     if(/承压|压箱|上压|重压|禁压|不可压|下箱/.test(t))question[2]=true;
     if(/堆叠|叠箱|叠放|stack/.test(t))question[1]=question[2]=true
    }
   }
   if(!['prod','note'].includes(key)&&facts.every((a,i)=>a.length===before[i])){
    for(let f of ({rot:[0],up:[1],floor:[1],down:[2],both:[1,2]})[key])question[f]=true
   }
  }
  const evidence=facts.map(a=>[...new Set(a.map(v=>v.cell))].join('、'));
  const rules=facts.map((a,i)=>{
   if(new Set(a.map(t=>t.v)).size>1)throw Error(evidence[i]+' 对“'+['水平旋转','是否必须落地','顶部放箱'][i]+'”的要求冲突，请在 Excel 中核实后重新导入。');
   if(!a.length||question[i]&&a[0].v===1)return null;
   return a[0].v
  });
  return {entries,product,rules,evidence,question,desc:entries.map(e=>e.header+'：'+e.raw).join(' · ')}
 }
}

function parseSheet(sh,file){
 if(!sh?.['!ref'])throw Error('所选工作表为空。');
 const end=XLSX.utils.decode_range(sh['!ref']).e;
 if(end.r>=20000)throw Error('请去掉尾部多余空白行，保留 20000 行以内。');
 const r=XLSX.utils.sheet_to_json(sh,{header:1,raw:true,blankrows:true,range:{s:{r:0,c:0},e:{r:end.r,c:Math.min(end.c,127)}}});
 let c={},head=-1,start20=-1;
 for(let j=0;j<Math.min(r.length,100);j++){
  if(!r[j].some(v=>defs19.id.test(norm(v))))continue;
  c={};start20=j;
  for(let k=j;k<Math.min(j+4,r.length);k++){
   r[k].forEach((v,i)=>{for(let [key,re] of Object.entries(defs19))if(re.test(norm(v)))c[key]=i});
   if(['id','l','w','h'].every(f=>c[f]!=null)){head=k;break}
  }
  if(head>=0)break
 }
 if(head<0)throw Error('找不到箱号、长、宽、高四列。请切换工作表，或使用「箱号 / 长 / 宽 / 高」或「CTN NO. / L / W / H」表头。');
 const meta={proj:'',ord:'',client:''},first=r.slice(0,head+1),lines=first.map(a=>a.map(clean).filter(Boolean)),rows=[],seen=new Map(),errors=[],byCol={proj:new Set(),ord:new Set(),client:new Set()};
 for(let a of lines)for(let i=0;i<a.length;i++){
  let m=a[i].split(/[:：]/);
  for(let f in meta)if(defs19[f].test(norm(m[0]))){
   let inline=clean(m.slice(1).join(':')),next=clean(a[i+1]);
   if(inline)meta[f]=inline;
   else if(next&&!a.some(t=>defs19.id.test(norm(t)))&&!Object.keys(meta).some(key=>defs19[key].test(norm(next.split(/[:：]/)[0]))))meta[f]=next
  }
 }
 let pl=lines.findIndex(a=>a.some(v=>/^packinglist$/.test(norm(v))));
 let title=pl>=0?lines.slice(pl+1).find(a=>a.length===1&&!/^(预估|最终)?装箱清单/.test(a[0]))?.[0]:'';
 let fallback=file.replace(/\.xls[xmb]?$/i,'').replace(/[-_ ]*(?:预估)?装箱清单.*$/,'');
 const mult=['l','w','h'].map(f=>{let u=r[head][c[f]];if(/英寸|inch|米\)|\(m\)|（米）/i.test(u)&&!/毫米|厘米/.test(u))throw Error('请将尺寸换算为 mm 后导入。');return /cm|厘米/i.test(u)?10:1});
 let total=null;
 const extract20=rules20(r,start20,head);
 for(let j=head+1;j<r.length;j++){
  let a=r[j],at=f=>clean(a[c[f]]),id=at('id'),d=['l','w','h'].map(at),q=at('qty');
  if(a.some(v=>/^(货物总数量|总数量|总箱数|合计|总计|total)$/i.test(norm(v)))&&!d.every(t=>+t>0)){if(q)total=Number(q);continue}
  if(!id&&!d.some(t=>t&&t!=='0')&&!+q)continue;
  if(defs19.id.test(norm(id)))continue;
  try{
   if(!id)throw Error('缺少箱号');
   let fmt=sh[XLSX.utils.encode_cell({r:j,c:c.id})]?.w;
   let ids=unpack(fmt&&+q>1&&fmt.includes(',')?fmt:fmt&&/^0\d+$/.test(fmt)?fmt:id);
   if(q&&+q!==ids.length)throw Error('箱号 '+id+' 展开为 '+ids.length+' 箱，包装数量为 '+q+' 箱');
   d=d.map((t,i)=>Number(t.replaceAll(',',''))*mult[i]);
   if(!d.every(t=>Number.isInteger(t)&&t>0&&t<=100000))throw Error('箱号 '+id+' 的长宽高须为正整数（mm）');
   let extracted=extract20(a,j+1);
   for(let f in meta)if(at(f))byCol[f].add(at(f));
   for(let label of ids){
    if(seen.has(label))throw Error('箱号 '+label+' 与第 '+seen.get(label)+' 行重复');
    seen.set(label,j+1);rows.push({label,d,kg:+at('kg')||0,...extracted,line:j+1})
   }
  }catch(e){errors.push('第 '+(j+1)+' 行：'+e.message)}
 }
 if(errors.length)throw Error(errors.slice(0,5).join('\n')+(errors.length>5?'\n共 '+errors.length+' 行有误':''));
 if(!rows.length)throw Error('表头下方没有找到箱子。');
 if(total!==null&&total!==rows.length)throw Error('合计 '+total+' 箱，与展开后 '+rows.length+' 箱不符。');
 if(rows.length>1500)throw Error('本页一次最多试排 1,500 箱，请按项目拆分。');
 for(let f in meta){if(byCol[f].size>1)throw Error('本表包含多个项目、订单或客户，请按项目订单拆分。');if(byCol[f].size)meta[f]=[...byCol[f]][0]}
 if(!title&&pl<0){let solo=lines.find(a=>a.length===1&&!/清单|装箱单|箱号|^packing|[:：]/i.test(a[0]));if(solo)title=solo[0]}
 meta.proj=meta.proj||clean(title).replace(/装预估箱清单|预估装箱清单|装箱清单/g,'').trim()||fallback||file;
 meta.ord=meta.ord||meta.proj.match(/(?:PI[A-Z]+\d{5,}|订单(?:号)?\s*[A-Za-z0-9]+)/i)?.[0]||'';
 return {rows,...meta,total}
}

// Dimensions of the actual layers, not the bounding cuboid.
function dim24(p,id){let a=layer24(p,id);return [a.l,a.w,a.h]}
function layer24(p,id){
 let up=id!==p.id,r=up?!!(p.u??p.r):!!p.r,b=box(id);
 return {id,x:(p.x||0)+(up?p.ox||0:0),y:(p.y||0)+(up?p.oy||0:0),l:b[r?2:1],w:b[r?1:2],r,z:up?box(p.id)[3]:0,h:b[3]}
}
function fit24(i,j,r,u){
 if(!can(i,2)||!can(j,1)||r&&!can(i,0)||u&&!can(j,0))return false;
 const b=box(i),t=box(j),l=b[r?2:1],w=b[r?1:2],x=t[u?2:1],y=t[u?1:2];
 return l<=L&&w<=W&&b[3]+t[3]<=Math.min(H,2540)&&x<=l&&y<=w&&(x*100>=95*l||y*100>=95*w)
}
function variants24(i,j){
 let a=[];
 for(let r of [false,true])for(let u of [false,true]){
  if(j?!fit24(i,j,r,u):u||r&&!can(i,0))continue;
  let b=box(i),l=b[r?2:1],w=b[r?1:2];
  if(l>L||w>W||b[3]>H)continue;
  a.push({id:i,a:j?[i,j]:[i],l,w,h:b[3]+(j?box(j)[3]:0),kg:b[4]+(j?box(j)[4]:0),r,u,ox:0,oy:0})
 }
 return a
}
function contact24(p,A){
 const t=layer24(p,p.a[1]);
 if(t.x===0||t.y===0||t.y+t.w===W)return true;
 for(let q of A)if(p.id!==q.id&&q.h>t.z){
  let a=layer24(q,q.a.at(-1)),b=layer24(q,q.id);
  for(let s of [a,b])if(s.z+s.h>t.z&&s.z<p.h&&(
    s.x+s.l===t.x&&dy(s,t)>0||(s.y+s.w===t.y||s.y===t.y+t.w)&&dx(s,t)>0))return true
 }
 return false
}
function align24(p,A,lock=false){
 if(p.a.length===1)return true;
 const [i,j]=p.a;if(!fit24(i,j,p.r,p.u))return false;
 const t=layer24(p,j),l=p.l-t.l,w=p.w-t.w;
 if(lock)return (p.ox===0||p.ox===l)&&(p.oy===0||p.oy===w)&&contact24(p,A);
 for(let x of l?[0,l]:[0])for(let y of w?[0,w]:[0]){
  p.ox=x;p.oy=y;if(contact24(p,A))return true
 }
 return false
}
function valid24(A){
 return A.every((p,i)=>{
  let a=layer24(p,p.id);
  if(p.x<0||p.y<0||p.l!==a.l||p.w!==a.w||p.x+p.l>L||p.y+p.w>W||p.h>H||p.r&&!can(p.id,0)||p.a[0]!==p.id||p.h!==p.a.reduce((s,id)=>s+box(id)[3],0)||!align24(p,A,true))return false;
  for(let j=0;j<i;j++)if(dx(p,A[j])&&dy(p,A[j]))return false;return true
 })
}
const area24=p=>p.l*p.w,shape24=(p,q)=>Math.abs(p.h-q.h)<=60&&Math.abs(p.l-q.l)<=40&&Math.abs(p.w-q.w)<=40;
function family24(id){
 let s=project?.rows[id-1]?.product?.trim()||'';
 return s.match(/(?:^|\b)[a-z]+\d+[a-z]*/i)?.[0]?.toUpperCase()||s.split(/[：:、（(]/)[0].replace(/[A-Z]组.*$/,'')
}
function edges24(){
 let es=[],sing=B.map(([i])=>variants24(i)),fam=B.map(([i])=>family24(i));
 for(let i=1;i<=B.length;i++)if(can(i,2))for(let j=1;j<=B.length;j++){
  if(B.length>360&&es.length>=i*42)break;if(i===j||!can(j,1)||box(i)[3]+box(j)[3]>Math.min(H,2540))continue;
  let v=variants24(i,j);if(!v.length)continue;
  const b=box(i),t=box(j),area=t[1]*t[2],ratio=area/(b[1]*b[2]);
  let similar=fam[i-1]&&fam[i-1]===fam[j-1]?1:0;
  es.push({i,j,v,area,ratio,similar,light:b[4]&&t[4]&&b[4]<t[4]?0:1})
 }
 return {es,sing}
}
// Rematch competing pairs by comparing the combined floor saved, with an optional replacement partner.
function groups24(data,mode,rnd){
 let {es,sing}=data,n=B.length,paired=Array(n+1).fill(null);
 if(mode!==-1){
 let edges=es.filter(e=>mode!==0||e.ratio===1).map(e=>{
  let quality=(e.ratio===1?1:0)+e.similar*.6+e.ratio*.33+e.light*.18;
  return {...e,value:e.area*(1+(mode<3?0:0.18*rnd()))+quality*[2000000,520000,45000,120000,340000,22000][mode%6]}
 }).sort((a,b)=>b.value-a.value);
 let ix=new Map(),key=(i,j)=>Math.min(i,j)*(n+1)+Math.max(i,j);
 function use(e){paired[e.i]=paired[e.j]=e}
 for(let e of edges){
  if(!paired[e.i]&&!paired[e.j])use(e);
  let k=key(e.i,e.j);if(!ix.has(k))ix.set(k,e)
 }
 for(let sweep=0;sweep<5;sweep++){
  let changed=0;
  for(let e of edges){
   let a=paired[e.i],b=paired[e.j];if(a&&a===b)continue;
   let k=a&&b&&ix.get(key(a.i+a.j-e.i,b.i+b.j-e.j));
   if(e.value+(k?.value||0)<=(a?.value||0)+(b?.value||0)+.01)continue;
   if(a)paired[a.i]=paired[a.j]=null;if(b)paired[b.i]=paired[b.j]=null;
   use(e);if(k)use(k);changed++
  }
  if(!changed)break
 }
 }
 let G=[];
 for(let i=1;i<=n;i++){
  let e=paired[i];if(e&&e.i!==i)continue;
  let v=e?e.v:sing[i-1],p=v[0];
  G.push({id:i,v,h:p.h,area:area24(p),long:Math.max(p.l,p.w),fam:family24(i)})
 }
 return G
}

// Search strips across the width. Try both rotations and a second complementary width before closing a strip.
function strips24(G,t,rnd){
 let un=new Set(G),out=[],j=t%7;
 for(let g of G){
  if(!un.delete(g))continue;
  let win,score=-Infinity;
  for(let a of g.v){
   let row=[a],ys=a.w,open=new Set(un),pen=0,bonus=0;
   while(ys<W&&row.length<12){
    let pick,val=Infinity;
    for(let b of open)for(let p of b.v){
     let left=W-ys-p.w;if(left<0)continue;
     let diff=Math.abs(p.l-a.l),hd=Math.abs(p.h-a.h),similar=shape24(p,a),exact=left<100;
     let cost=diff*(j===1?1.6:.9)+hd*(j===3?.08:.3)+Math.min(left,600)*.19-(similar?350:0)-(b.fam&&b.fam===g.fam?70:0)-(exact?190:0);
     if(cost<val){pick={p,b,diff,hd,similar};val=cost}
    }
    if(!pick||pick.diff>Math.min(600,a.l*.34)||pick.hd>(j===1?500:1050))break;
    open.delete(pick.b);row.push(pick.p);ys+=pick.p.w;
    pen+=pick.diff+pick.hd*.12;bonus+=pick.similar?100:0
   }
   let sc=ys+(ys===W?350:0)-pen*.42+bonus+(j===4?a.l*.25:j===5?-a.l*.3:0);
   if(sc>score){score=sc;win=row}
  }
  for(let a of win)un.delete(G.byId.get(a.id));
  win.sort((a,b)=>b.h-a.h||b.w-a.w);
  out.push(win)
 }
 return out
}
function put24(v,A,mode,random){
 let best,cost=Infinity,end=0;
 for(let q of A)end=Math.max(end,q.x+q.l);
 for(let a of v){
  let x=0;
  while(x+a.l<=L){
   let y=0,next=Infinity;
   for(let q of A){
    if(q.x+q.l<=x||q.x>=x+a.l)continue;
    next=Math.min(next,q.x+q.l);
    if(y+a.w<=q.y)break;
    y=Math.max(y,q.y+q.w)
   }
   if(y+a.w<=W){
    let p={...a,x,y};
    if(align24(p,A)){
     let same=0;
     for(let q of A)if(shape24(p,q)&&(q.x+q.l===x&&dy(p,q)||q.y+q.w===y&&dx(p,q)))same=1;
     let c=x+y*.08+(mode===1?p.l*.22:mode===2?-p.l*.28:mode===3?Math.max(0,x+p.l-end)*.38:0)
      -(p.w+y===W?180:0)-same*220+(p.l<p.w&&p.w>=p.l*3?290:0)+(mode===4?random()*420:0);
     if(c<cost){cost=c;best=p}break
    }
   }
   x=next
  }
 }
 return best
}
function pack24(G,t,rnd,rows,limit=Infinity){
 let bins=[],mode=t%5;
 const add=(p,A)=>{p.seq=A.length;A.push(p);A.sort((a,b)=>a.y-b.y)};
 if(t>=310&&G.length<300){
  let count=Math.ceil(G.reduce((s,g)=>s+g.area,0)/(L*W)),avg=G.reduce((s,g)=>s+g.h,0)/G.length;
  let selected=rows.filter(row=>row.reduce((s,p)=>s+p.w,0)===W&&Math.max(...row.map(p=>p.l))-Math.min(...row.map(p=>p.l))<=100&&Math.max(...row.map(p=>p.h))>=avg).slice(0,Math.min(limit,count));
  if(!selected.length)return;
  for(let row of selected){
   let A=[],y=0;
   for(let v of row){let p={...v,x:0,y};if(!align24(p,A))return;add(p,A);y+=p.w}
   bins.push(A)
  }
  rows=rows.filter(row=>!selected.includes(row))
 }
 for(let row of rows){
  if(row.length>1){
   let ok=false;
   for(let A of bins.concat([[]])){
    if(!A.length&&bins.length===limit)break;
    let y=0,block=[],max=0,min=L;
    for(let a of row){
     let x=0;for(let b of A)if(b.y<y+a.w&&b.y+b.w>y)x=Math.max(x,b.x+b.l);
     if(x+a.l>L)break;
     let p={...a,x,y};if(!align24(p,A.concat(block)))break;
     min=Math.min(min,x);max=Math.max(max,x);block.push(p);y+=a.w
    }
    if(block.length!==row.length||max-min>(t%3===1?420:160))continue;
    if(!A.length)bins.push(A);
    block.forEach(p=>add(p,A));ok=true;break
   }
   if(ok)continue
  }
  for(let a of row){
   let done=false;
   for(let A of bins){
    let p=put24(G.byId.get(a.id).v,A,mode,rnd);
    if(p){add(p,A);done=true;break}
   }
   if(!done){
    if(bins.length>=limit)return;
    let A=[],p=put24(G.byId.get(a.id).v,A,mode,rnd);if(!p)return;
    add(p,A);bins.push(A)
   }
  }
 }
 return bins
}
function compact24(A){
 for(let k=0;k<5;k++){
  let moved=false;
  for(let p of [...A].sort((a,b)=>a.x-b.x||a.y-b.y))for(let axis of ['x','y','x']){
   let delta=gap(p,A,axis)[0];if(!delta)continue;
   p[axis]-=delta;
   if(A.every(q=>q.a.length<2||contact24(q,A)))moved=true;else p[axis]+=delta
  }
  if(!moved)break
 }
}
const avg24=A=>A.reduce((s,p)=>s+p.h,0)/A.length;
function quality24(bins){
 let span=0,high=0,inv=0,inside=0,thin=0,aligned=0,broken=0,low=0;
 let shapes=new Map();
 for(let [i,A] of bins.entries()){
  let end=span23(A);span+=end;
  let avg=A.reduce((v,p)=>v+p.h,0)/A.length;
  for(let p of A){
   high+=p.x*p.h;
   inv+=(p.h-avg)*(p.x+p.l*.5)/L;
   if(p.h<avg-300&&p.x<end*.28)low+=avg-p.h;
   if(p.w>p.l*3&&p.x<end-p.l)thin+=p.w;
   let type=[Math.min(p.l,p.w),Math.max(p.l,p.w),p.h].join('/'),last=shapes.get(type);
   if(last!=null&&last!==i)broken++;shapes.set(type,i);
   for(let q of A)if(q!==p){
    let d=dy(p,q);
    if(d&&p.x+p.l<=q.x&&q.h>p.h+150)inv+=(q.h-p.h)*d/W*.24;
    if(q.y+q.w===p.y&&Math.abs(q.x-p.x)<=100&&Math.abs(q.l-p.l)<=100)aligned+=Math.min(q.l,p.l);
    if(q.id<p.id&&shape24(p,q)&&touch22(p,q))aligned+=700
   }
  }
  inside+=(end*W-area23(A))/W
 }
 let quality=0;
 for(let p of bins.flat())if(p.a.length>1){
  let a=box(p.id),b=box(p.a[1]);quality+=2*b[1]*b[2]/W;
  if(family24(p.id)&&family24(p.id)===family24(p.a[1]))quality+=480;
  if(a[1]*a[2]===b[1]*b[2])quality+=500;
  if(a[4]&&b[4]&&a[4]<b[4])quality-=650
 }
 for(let A of bins){
  let front=A.filter(p=>p.x===0),spread=Math.max(...front.map(p=>p.l))-Math.min(...front.map(p=>p.l));
  let fill=front.reduce((s,p)=>s+p.w,0);
  if(front.some(p=>p.h===Math.max(...A.map(q=>q.h)))&&fill===W&&spread<=100&&front.every(p=>p.h>=1800)&&front.length>=2)quality+=front.reduce((v,p)=>v+(p.a.length>1?p.h:0),0)+4*Math.min(...front.map(p=>p.l));if(front.some(p=>p.h===Math.max(...A.map(q=>q.h)))&&fill>=W-100&&spread<=120)quality+=(fill===W?5:1)*Math.min(...front.map(p=>p.h))*(Math.min(...front.map(p=>p.h))>=1800?1:.45)
 }
 let score=span*.35-quality+bins.reduce((s,A)=>s+A.reduce((v,p)=>v+(p.x===0?Math.max(0,avg24(A)-p.h-250)*5:0),0),0)+inside*1.5+inv*1.45+low*.72+thin*.28+broken*420-aligned*.24;
 for(const A of bins){
   const top=Math.max(...A.map(p=>p.h)),corner=A.find(p=>!p.x&&!p.y);
   score+=(top-(corner?.h||0))*10;
   if(A.length<126){const g=holes28(A);score+=(g.area+g.largest*3)/1000}
  }
 return {span,high,score,inv,inside,aligned,broken}
}


// The main solver works in the selected starting type. Only the final cabinet may be downsized.
// All synchronous trials restore the caller's geometry, including on early exit.
const sizes25={'20GP':[5700,2280],'40GP':[11700,2280],'40HQ':[11700,2580]};
const type25=(c=choice,i=bin)=>c?.types?.[i]||project?.type||'40GP';
function size25(t){[L,H]=sizes25[t]}
function under25(t,fn){const prev=[L,H];try{size25(t);return fn()}finally{[L,H]=prev}}
function checkAll25(c){
 const ids=c.bins.flatMap(A=>A.flatMap(p=>p.a)),seen=new Set(ids);
 return ids.length===B.length&&B.every(([id])=>seen.has(id))&&c.bins.every((A,i)=>A.length&&under25(type25(c,i),()=>valid24(A)))
}
function mix25(c){
 let totals=new Map();
 c.bins.forEach((a,i)=>{let t=type25(c,i);totals.set(t,(totals.get(t)||0)+1)});
 return [...totals].map(([t,n])=>n+' × '+t).join(' + ')
}
function limit25(A,n,marks){
 if(!marks?.size)return true;
 const pos=positions22([A]),end=span23(A);
 for(let [id,m] of marks){
  const p=pos.get(id);if(!p)continue;
  p.n=n;
  for(let key of m.acts){
   if(key==='pin'&&!same22(p,m.pin)||key==='bin'&&n!==m.targetBin||
     key==='turn'&&!p.r||key==='straight'&&p.r||key==='back'&&p.x!==0||
     key==='left'&&p.y!==0||key==='right'&&p.y+p.w!==W||key==='door'&&p.x+p.l!==end||
     key==='inward'&&(m.limit>0?p.x>=m.limit:p.x!==0)||
     key==='on'&&(!p.k||p.id!==m.mate)||key==='floor'&&p.k||key==='alone'&&p.a.length>1||
     key==='clear'&&!p.k&&p.a.length>1)return false;
   if(key==='near'){
    const q=pos.get(m.mate);if(!q||!touch22(p,{...q,n}))return false
   }
  }
 }
 return true
}
function trial25(source,n,type,marks){
 return under25(type,()=>{
  let split=[],groups=[],tall=[],locked=[],oversize=[];
  const has=(id,k)=>marks?.get(id)?.acts.includes(k);
  for(let p of source){
   for(let id of p.a)if(box(id)[3]>H)tall.push(label19(id)+'# H'+box(id)[3]);
   if(p.h>H&&p.a.length>1){
    if(p.a.some(id=>has(id,'pin')||has(id,'on')))locked.push(name(p.a));
    else {split.push(name(p.a)+' H'+p.h);groups.push(...p.a.map(id=>[id]))}
   }else groups.push(p.a)
  }
  let result={type,split,attempts:0},fail=reason=>({...result,reason});
  if(tall.length)return fail('单箱超高：'+tall.join('、'));
  if(locked.length)return fail('超高组合已锁定或指定叠放：'+locked.join('、'));
  const ids=source.flatMap(p=>p.a),expected=new Set(ids);
  function ok(A){
   if(!A||A.length!==groups.length)return false;
   let flat=A.flatMap(p=>p.a);
   return flat.length===ids.length&&new Set(flat).size===expected.size&&flat.every(i=>expected.has(i))&&valid24(A)&&limit25(A,n,marks)
  }
  const success=(A,reason)=>({...result,A,reason,span:span23(A),max:Math.max(...A.map(p=>p.h))});
  if(ok(source))return success(source,'原位装得下');
  let G=[];
  for(let a of groups){
   let v=variants24(...a).filter(p=>a.every((i,k)=>{
    let turn=k?p.u:p.r;
    return !((turn&&has(i,'straight'))||(!turn&&has(i,'turn')))
   }));
   if(!v.length){oversize.push(name(a));continue}
   let p=v[0];G.push({id:a[0],v,area:area24(p),h:p.h,long:Math.max(p.l,p.w),fam:family24(a[0])})
  }
  if(oversize.length)return fail('尺寸或转向受限：'+oversize.join('、'));
  let area=G.reduce((s,g)=>s+g.area,0);
  if(area>L*W)return fail((split.length?'拆后':'')+'需 '+(area/1e6).toFixed(2)+' ㎡，可用 '+(L*W/1e6).toFixed(2)+' ㎡');
  let best=null,score=Infinity,neat=-1,seed=403571,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  G.byId=new Map(G.map(g=>[g.id,g]));
  const rounds=G.length>100?12:G.length>50?36:96;
  for(let t=0;t<rounds;t++){
   result.attempts++;
   for(let g of G)g.rank=[g.h,g.long,g.area/1000,g.h+g.long*.3][t%4]+(t<8?0:rand()*(t<36?450:2100));
   G.sort((a,b)=>b.rank-a.rank||b.area-a.area||a.id-b.id);
   let rows=t%8<4?strips24(G,t,rand):G.map(g=>[g.v[0]]);
   let b=pack24(G,t,rand,rows,1);
   if(!b)continue;
   let A=b[0];compact24(A);
   if(!ok(A))continue;
   let value=quality24([A]).score;
   const rank=strategy27===2?regular27([A]):0;
   if(rank>neat||rank===neat&&value<score){score=value;best=A;neat=rank}
   if(best&&t>=(strategy27===2?31:15))break
  }
  if(!best)return fail('试排 '+result.attempts+' 次，未找到满足尺寸、贴靠和逐箱要求的位置');
  return success(best,split.length?'拆叠后装得下':'重排后装得下')
 })
}
function finalize25(c,marks){
 const n=c.bins.length-1,source=c.bins[n],t=project.type;
 const tests=[];
 for(let type of ['20GP','40GP','40HQ']){
  if(type===t){tests.push({type:t,A:source,span:span23(source),max:Math.max(...source.map(p=>p.h)),split:[],reason:'原柜方案'});break}
  tests.push(trial25(source,n,type,marks))
 }
 const selected=tests.find(q=>q.A),bins=[...c.bins.slice(0,n),selected.A],types=bins.map((_,i)=>i===n?selected.type:t);
 let r={...c,bins,types,tail:tests,span:bins.reduce((s,A)=>s+span23(A),0),count:bins.reduce((s,A)=>s+A.length,0),
  reduced:selected.type!==t,grade25:['20GP','40GP','40HQ'].indexOf(selected.type)};
 if(r.reduced&&!c.attempts)Object.assign(r,under25(t,()=>quality24(bins)));
 if(!checkAll25(r))throw Error('末柜试装没有通过全单复核，请重新核对。');
 return r
}
function summary25(c){
 const v=c.tail.find(q=>q.A);
 return '末柜 '+(c.bins.length===1?'':('第 '+c.bins.length+' 柜 '))+(v.type===project.type?'保留 '+v.type:project.type+' 改为 '+v.type)+(v.split.length?'，拆开 '+v.split.length+' 组':'')+'。'
}
function trials25(c){
 const n=c.bins.length-1;
 let s='<p><b>'+mix25(c)+'</b>　'+summary25(c)+'先比较柜数，再按 20GP、40GP、40HQ 选择，门端留 100 mm。</p>';
 s+=table(['末柜试装','长 × 宽 × 高 mm','超高叠组','试装结果','占长 / 门余 mm'],c.tail.map(q=>{
  let [l,h]=sizes25[q.type],selected=q.type===type25(c,n);
  return [selected,q.type+(selected?' · 采用':''),[fmt(l+100),'2,300',fmt(h)].join(' × '),q.split.length?q.split.length+' 组':'—',
   tag(q.A?'通过':'未采用',q.A?'':'warn')+safe(q.reason),q.A?fmt(q.span)+' / '+fmt(l+100-q.span):'—']
 }));
 const over=c.tail.find(q=>q.split.length);
 if(over)s+='<p>普柜限高 2,280 mm，试装时拆开：'+safe(over.split.join('；'))+'。'+(c.reduced?'已按拆后位置出图。':'普柜未通过，原柜叠组保留。')+'</p>';
 return s
}


// Score only actual shared edges. Each mm of exposed perimeter earns zero;
// wall contact is credited once and neighbour contact on both cartons.
// Sweep strips between real carton edges. In each Y lane the unoccupied run
// opening directly onto the doors is excluded. Variable-width histogram gives
// the largest internal rectangle, including gaps touching either sidewall.
function holes28(A){
 const ys=[...new Set([0,W,...A.flatMap(p=>[p.y,p.y+p.w])])].sort((a,b)=>a-b);
 const xs=[...new Set([0,...A.flatMap(p=>[p.x,p.x+p.l])])].sort((a,b)=>a-b);
 const height=new Float64Array(xs.length),sweep=A.slice().sort((a,b)=>a.x-b.x);
 let area=0,largest=0,rect=null;
 for(let i=1;i<ys.length;i++){
  let y=ys[i-1],h=ys[i]-y,active=sweep.filter(p=>p.y<=y&&y<p.y+p.w);
  let stack=[],k=0;
  for(let j=0;j<xs.length;j++){
   const x=xs[j];
   while(k<active.length&&active[k].x+active[k].l<=x)k++;
   if(k<active.length&&active[k].x>x){
    height[j]+=h;area+=h*(xs[j+1]-x)
   }else height[j]=0;
   let start=x;
   while(stack.length&&stack.at(-1).h>height[j]){
    const prev=stack.pop();start=prev.x;
    const size=(x-start)*prev.h;
    if(size>largest){largest=size;rect={x:start,y:ys[i]-prev.h,l:x-start,w:prev.h}}
   }
   if(height[j]&&(!stack.length||stack.at(-1).h<height[j]))stack.push({x:start,h:height[j]})
  }
 }
 return {area,largest,rect}
}
// Compare the installed total height, whether it comes from one carton or a stack.
function measure28(A){
 const top=Math.max(...A.map(p=>p.h)),origin=A.find(p=>!p.x&&!p.y);
 const loss=top-(origin?.h||0);
 let disorder=0;
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){
  let a=A[i],b=A[j];if(a.h===b.h)continue;
  if(a.h<b.h)[a,b]=[b,a];
  const diff=a.h-b.h;
  if(a.x>=b.x+b.l)disorder+=diff*dy(a,b)/W;
  if(a.y>=b.y+b.w)disorder+=diff*dx(a,b)/Math.max(a.l,b.l)*.55;
  if(a.h===top&&a.x>b.x&&a.y>=b.y)disorder+=diff*.25
 }
 const gap=holes28(A),end=span23(A),neat=regular27([A]);
 const drift=(gap.area*.7+gap.largest*2.6+Math.max(0,gap.largest-300000)*4)/1000;
 const cost=disorder*2.3+drift-A.reduce((n,p)=>n+affinity29(p)*25,0)+(strategy27===2?(100-neat)*47+end*.06:end*.65+(100-neat)*5);
 return {loss,top,disorder,gap,end,neat,cost}
}
function sort28(p,q){return q.h-p.h||p.x-q.x||p.y-q.y||p.id-q.id}
function sections28(A,k){
 const d=k==='x'?'l':'w',chunks=[];
 for(let p of A.slice().sort((a,b)=>a[k]-b[k])){
  let r=chunks.at(-1);
  if(!r||r.end<=p[k]){r={start:p[k],end:0,items:[],h:0};chunks.push(r)}
  r.items.push(p);r.h=Math.max(r.h,p.h);r.end=Math.max(r.end,p[k]+p[d])
 }
 return chunks
}
function ordered28(A,k){
 let pos=0,out=[];
 for(const r of sections28(A,k).sort((a,b)=>b.h-a.h)){
  for(const p of r.items)out.push({...p,[k]:p[k]+pos-r.start});
  pos+=r.end-r.start
 }
 return out
}
// A rigid move keeps the y-offsets of every stack in the band, including upper layers.
function shifts28(A,hole,tryMove){
 const seen=new Set();
 const seeds=A.slice().sort((a,b)=>Math.abs(a.x-hole.x)-Math.abs(b.x-hole.x));
 for(let p of seeds.slice(0,A.length>125?10:A.length>60?36:A.length)){
  if(p.y+p.w===W)continue;
  const band=A.filter(q=>dx(p,q)>0);
  for(let group of [band,band.filter(q=>q.y>=p.y),[p]]){
   const key=group.map(q=>q.id).join(',');
   if(seen.has(key))continue;seen.add(key);
   const locked=new Set(group);
   let max=W;
   for(let b of group){
    max=Math.min(max,W-b.y-b.w);
    for(let q of A)if(!locked.has(q)&&q.y>=b.y+b.w&&dx(b,q))max=Math.min(max,q.y-b.y-b.w)
   }
   if(max<=0)continue;
   let moves=new Set([max]);
   for(let q of A)if(!locked.has(q)&&q.x>=p.x+p.l){
    const t=q.y+q.w-p.y;if(t>0&&t<max)moves.add(t);
    if(moves.size>=3)break
   }
   for(let delta of moves){
    const moved=A.map(q=>({...q,y:q.y+(locked.has(q)?delta:0)}));
    // Re-open the X lanes; never follow this with unconditional Y- compaction.
    for(let z of moved.slice().sort((a,b)=>a.x-b.x))z.x-=gap(z,moved,'x')[0];
    tryMove(moved,{ids:group.map(q=>q.a),delta})
   }
  }
 }
}
function refine28(input,index=0,marks,deep=true){
 const clone=A=>A.map(p=>({...p}));
 let best=input,metric=measure28(best),shift=null;
 const original=metric;
 const held=new Set(input.filter(p=>p.a.some(i=>marks?.get(i)?.acts?.includes('pin'))).map(p=>p.id));
 const validate=A=>{
  if(A.length!==input.length||span23(A)>L)return false;
  if(!project)return checks(A).every(t=>t[1])&&limit25(A,index,marks);
  for(let p of A)if(p.a.length>1&&!align24(p,A,true)&&(held.has(p.id)||!align24(p,A)))return false;
  return valid24(A)&&limit25(A,index,marks)
 };
 function consider(A,move){
  if(!A||!validate(A))return;
  const d=measure28(A);
  if(d.loss>metric.loss)return;
  // A taller corner should not create a new large pocket in a compact layout.
  if(d.gap.largest>Math.max(500000,original.gap.largest+150000)&&d.gap.area>original.gap.area+150000)return;
  if(move){
   if(d.end>metric.end||d.gap.area>metric.gap.area||d.gap.largest>metric.gap.largest||
      d.gap.area===metric.gap.area&&d.gap.largest===metric.gap.largest||d.disorder>metric.disorder+1)return;
   if(d.cost>=metric.cost&&d.gap.largest>=metric.gap.largest-100000&&d.gap.area>=metric.gap.area-150000)return;
   move={...move,from:metric.gap,to:d.gap}
  }else if(d.loss===metric.loss&&d.cost>=metric.cost-.001)return;
  best=A;metric=d;shift=move||null
 }
 if(input.length>1){
  const highFirst=input.slice().sort(sort28);
  const blocks=sections28(input,'x').map(r=>ordered28(r.items,'y')).flat();
  consider(ordered28(blocks,'x'));
  for(const order of [highFirst,clone(blocks).sort(sort28)]){
   const arr=[];
   for(let p of order){
    const q={...p,x:0};
    for(let other of arr)if(dy(other,p)>0)q.x=Math.max(q.x,other.x+other.l);
    arr.push(q)
   }
   consider(arr)
  }
  if(input.length<=125){
   const variants=highFirst.map(p=>{
    const v=project?variants24(...p.a):[p];
    return {id:p.id,v,h:p.h,fam:family24(p.id),area:p.l*p.w}
   });

   for(let t=0;t<(deep?12:3);t++){
    let ordered=variants.slice(),arr=[];
    if(t>=5){
     const n=t%2?200:400;
     ordered.sort((a,b)=>Math.floor(b.h/n)-Math.floor(a.h/n)||b.area-a.area);
     if(ordered[0].h!==highFirst[0].h)ordered.unshift(ordered.splice(ordered.indexOf(variants[0]),1)[0])
    }
    for(let g of ordered){
     let v=t===0?[highFirst.find(p=>p.id===g.id)]:g.v;
     const z=put24(v,arr,t%4,()=>.5);
     if(!z)break;
     arr.push(z);arr.sort((a,b)=>a.y-b.y)
    }
    consider(arr)
   }
  }
  if(deep&&input.length<90){
   // Same footprints can exchange their entire stacks without creating a new hole.
   for(let i=0;i<best.length;i++)for(let j=0;j<i;j++){
    let a=best[i],b=best[j];
    if(a.l!==b.l||a.w!==b.w||a.h===b.h||(a.h-b.h)*(a.x-b.x||a.y-b.y)<=0)continue;
    let trial=clone(best);
    Object.assign(trial[i],{x:b.x,y:b.y});Object.assign(trial[j],{x:a.x,y:a.y});consider(trial)
   }
  }
  for(let pass=0;pass<(deep&&input.length<=125?3:1);pass++){
   const prev=best;
   if(metric.gap.largest<40000)break;
   shifts28(best,metric.gap.rect,consider);
   if(prev===best)break
  }
 }
 const A=clone(best).sort((a,b)=>a.x-b.x||a.y-b.y);
 A.forEach((p,i)=>p.seq=i);
 return {A,metric,original,shift}
}
function result28(c,marks){
 const notes=c.bins.map((A,i)=>under25(type25(c,i),()=>refine28(A,i,marks)));
 const bins=notes.map(r=>r.A),last=bins.at(-1),tail=c.tail.map(t=>t.type===c.types.at(-1)?{...t,A:last,span:span23(last)}:t);
 const r={...c,bins,tail,notes,span:bins.reduce((n,A)=>n+span23(A),0),neat:regular27(bins)};
 if(!c.attempts)Object.assign(r,under25(project.type,()=>quality24(bins)));
 if(!checkAll25(r))throw Error('高度与空隙复查未通过，已保留原结果。');
 return r
}
function rank28(c){
 let loss=0,disorder=0,gaps=0;
 for(let {metric:m} of c.notes){
  loss+=m.loss;disorder+=m.disorder;
  gaps+=m.gap.area/1000+Math.max(0,m.gap.largest-200000)/200
 }
 const core=disorder*1.5+gaps*1.3-c.bins.reduce((s,A,i)=>s+under25(type25(c,i),()=>A.reduce((v,p)=>v+affinity29(p)*55,0)),0);
 return {loss,cost:core+(strategy27===2?(100-c.neat)*330*c.bins.length:c.score*.32+c.span*.16)}
}
function select28(a,b){
 let d=a.bins.length-b.bins.length;
 if(d)return d;
 let x=rank28(a),y=rank28(b);
 return x.loss-y.loss||(strategy27===1?a.grade25-b.grade25:0)||x.cost-y.cost||a.grade25-b.grade25||a.score-b.score
}
function detail28(info){
 const m=info.metric,a=info.A.find(p=>!p.x&&!p.y),v=info.shift;
 return (a?'原点 '+name(a.a)+' H'+a.h+' mm':'原点空置')+'，本柜最高 '+m.top+' mm。'+
 (v?'沿 Y+ 平移 '+v.ids.length+' 组 '+v.delta+' mm，再向柜底收紧。':'')+
 '最大内部空位 '+(m.gap.largest/1e6).toFixed(2)+' ㎡（不含直通柜门的余量）。'
}
function audit28(info){
 const rows=[['原点与最高组的高度差','loss'],['最大内部空位','largest'],['内部空位合计','area'],['货区占长','end']];
 const display=(q,k)=>k in q?fmt(q[k])+' mm':(q.gap[k]/1e6).toFixed(3)+' ㎡';
 return '<p>'+safe(detail28(info))+'</p>'+table(['高度与空位复查','复查前','复查后'],rows.map(([t,k])=>[false,t,display(info.original,k),display(info.metric,k)]))
}

function regular27(bins){
 let total=0,credit=0;
 for(const A of bins)for(let i=0;i<A.length;i++){
  const p=A[i];total+=2*(p.l+p.w);
  credit+=(p.x===0?p.w:0)+(p.y===0?p.l:0)+(p.y+p.w===W?p.l:0);
  for(let j=0;j<i;j++){
   const q=A[j];
   let k,d,len;
   if(p.y+p.w===q.y||q.y+q.w===p.y){k='x';d='l';len=dx(p,q)}
   else if(p.x+p.l===q.x||q.x+q.l===p.x){k='y';d='w';len=dy(p,q)}
   if(!len)continue;
   const near=v=>Math.max(0,1-Math.abs(v)/250);
   const flush=(near(p[k]-q[k])+near(p[k]+p[d]-q[k]-q[d]))/2;
   const even=Math.max(0,1-Math.abs(p.h-q.h)/800);
   credit+=2*len*(.35+.45*flush+.20*even)
  }
 }
 return total?Math.round(1000*credit/total)/10:0
}
// Extra search for strategy 2: both allowed turns compete to build coherent rows.
function rows27(G,t){
 let free=new Set(G),rows=[];
 for(let g of G){
  if(!free.delete(g))continue;
  let best=null;
  for(const seed of g.v){
   let width=seed.w,row=[seed],used=new Set(),bonus=0;
   while(width<W&&row.length<12){
    let win=null;
    for(let h of free)if(!used.has(h))for(const p of h.v){
     const gap=W-width-p.w,d=Math.abs(p.l-seed.l),dh=Math.abs(p.h-seed.h);
     if(gap<0||d>[50,150,300,500][t%4]||dh>(t%3?550:1000))continue;
     const value=(d===0?400:0)+(gap===0?330:0)+(shape24(seed,p)?240:0)-d*2-dh*.35-gap*.11;
     if(!win||value>win.value)win={h,p,value}
    }
    if(!win)break;
    used.add(win.h);row.push(win.p);width+=win.p.w;bonus+=win.value
   }
   const value=bonus+width*.3+(width===W?500:0);
   if(!best||value>best.value)best={row,used,value}
  }
  for(let h of best.used)free.delete(h);
  rows.push(best.row.sort((a,b)=>b.h-a.h||b.w-a.w))
 }
 return rows.sort((a,b)=>Math.floor(b[0].h/250)-Math.floor(a[0].h/250)||b.length-a.length||b[0].l-a[0].l)
}
const byRegular27=(a,b)=>a.bins.length-b.bins.length||b.neat-a.neat||a.grade25-b.grade25||a.score-b.score;
async function regularSearch27(base,pool,data){
 let seed=8493,rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 let limit=base.best.bins.length,passed=0,attempted31=0;
 const rounds=B.length>600?4:B.length>240?12:B.length>150?32:80;
 for(let t=0;t<rounds;t++){
  
  if(t%8===0){progress27('按边长和高度配排 '+(t+1)+' / '+rounds);await new Promise(r=>setTimeout(r,0))}
  attempted31++;
  const G=groups24(data,t%6,rnd);
  for(let g of G)g.rank=[g.h,g.long,g.area/1000,g.h+g.long*.35][t%4]+rnd()*(t<6?0:700);
  G.sort((a,b)=>b.rank-a.rank);G.byId=new Map(G.map(g=>[g.id,g]));
  let bins=pack24(G,t,rnd,rows27(G,t),limit);
  if(!bins)continue;
  bins.forEach(compact24);
  if(!bins.every(valid24))continue;
  if(B.length<300)reassort24(bins);
  passed++;limit=bins.length;
  let small=bins.findIndex(A=>span23(A)<=5700&&A.every(p=>p.h<=2280));
  if(small>=0&&L>5700)bins.push(bins.splice(small,1)[0]);
  pool.push({bins,...quality24(bins),count:G.length,title:'齐边成排 · 第 '+(t+1)+' 次'})
 }
 progress27('复核齐边排法和末柜尺寸…');
 const finalists=base.tries.slice(),seen=new Set();
 const key=c=>c.bins.map(A=>A.map(p=>[p.a.join('+'),p.x,p.y,+p.r,+p.u,p.ox,p.oy].join(':')).sort().join(';')).join('|');
 for(let c of finalists){c.neat=regular27(c.bins);seen.add(key(c))}
 for(let c of pool)c.neat=regular27(c.bins);
 pool.sort(byRegular27);
 let tried=0;
 for(let c of pool){
  if(c.bins.length>limit||tried>=24)break;
  if(seen.has(key(c)))continue;
  if(tried++%4===0)await new Promise(r=>setTimeout(r,0));
  let trial=result28(finalize25(c));
  trial.neat=regular27(trial.bins);
  let id=key(trial);
  if(!seen.has(id)){finalists.push(trial);seen.add(id)}
 }
 let tries=finalists.sort(select28);
 
 return {...base,attempted:base.attempted+attempted31,passed:base.passed+passed,best:tries[0],tries}
}

const prefKey29='superu-layout-29',blank29=()=>({enabled:true,epoch:0,counts:{}});
let prefs29=blank29(),local29=true;
try{
 const r=JSON.parse(localStorage.getItem(prefKey29));
 if(r?.counts&&typeof r.enabled==='boolean')prefs29=r
}catch{local29=false}
const cluster29=p=>strategy27+':'+(p.a.length>1?'stack':'single')+':'+(p.h>=1800?'high':'low');
function affinity29(p){
 if(!prefs29.enabled)return 0;
 const v=prefs29.counts[cluster29(p)];
 if(!v)return 0;
 const [xm,xp,ym,yp]=v,xx=p.x/Math.max(1,L-p.l),yy=p.y/Math.max(1,W-p.w);
 return ((xp-xm)*(2*xx-1)+(yp-ym)*(2*yy-1))/(5+xm+xp+ym+yp)
}
function save29(){
 try{localStorage.setItem(prefKey29,JSON.stringify(prefs29))}catch{local29=false}
 summary29()
}
function learn29(before,items){
 if(!prefs29.enabled)return;
 before.learned={epoch:prefs29.epoch,entries:[]};
 for(let [p,dirs] of items){
  const key=cluster29(p);
  for(let k of new Set(dirs)){
   if(k<0)continue;
   (prefs29.counts[key]??=[0,0,0,0])[k]++;
   before.learned.entries.push([key,k])
  }
 }
 save29()
}
function forget29(last){
 if(last.learned?.epoch!==prefs29.epoch)return;
 for(let [key,i] of last.learned.entries){
  let v=prefs29.counts[key];if(v?.[i])v[i]--
 }
 save29()
}
function summary29(){
 const t=[0,0,0,0];
 for(let [k,a] of Object.entries(prefs29.counts))if(k.startsWith(strategy27+':'))a.forEach((v,i)=>t[i]+=v);
 $('learn29').checked=prefs29.enabled;
 $('prefSummary29').textContent='策略 '+strategy27+' · 排布偏好'+(!prefs29.enabled?'（已停用）':'')+'　'+t.reduce((s,v)=>s+v,0)+' 次';
 $('prefReport29').textContent=['X− 柜底','X+ 柜门','Y− 左壁','Y+ 右壁'].map((s,i)=>s+' '+t[i]).join('　')+'。'+(local29?'保存在此浏览器。':'仅本页有效。')
}
function noteLearn29(before,ids,marks,was,now){
 const dirs={inward:0,back:0,door:1,left:2,right:3};
 learn29(before,ids.filter(id=>marks.has(id)).map(id=>{
  let a=was.get(id),b=now.get(id),actions=marks.get(id).acts;
  let v=actions.filter(k=>k in dirs).map(k=>dirs[k]);
  if(!v.length&&actions.includes('near')&&a.n===b.n)v=delta29(a,b);
  return [b.base,v]
 }))
}
function delta29(a,b){
 return [a.x>b.x?0:a.x<b.x?1:-1,a.y>b.y?2:a.y<b.y?3:-1].filter(k=>k>=0)
}

function space29(A){
 const m=measure28(A);
 m.internal=m.gap; m.gap=holes28([...A,{x:m.end,y:0,w:W,l:1}]);
 return m
}

// One pass per destination, revisiting its skyline after every accepted transfer.
function slots29(A,v,end){
 const out=[],xs=new Set([0,...A.map(q=>q.x+q.l)]);
 for(const x of xs){
  if(x+v.l>L||x+v.l>end+Math.min(300,v.l*.35))continue;
  const active=A.filter(q=>x<q.x+q.l&&q.x<x+v.l).sort((a,b)=>a.y-b.y);
  let low=0;
  for(const q of [...active,{y:W,w:0}]){
   if(q.y-low>=v.w)for(const y of new Set([low,q.y-v.w])){
    const p={...v,x,y};
    if(x&&!A.some(b=>b.x+b.l===x&&dy(p,b)))continue;
    if(align24(p,A))out.push(p)
   }
   low=Math.max(low,q.y+q.w)
  }
 }
 return out
}
function donor29(source,p,n,marks,prev){
 const R=source.filter(q=>q!==p).map(q=>({...q}));
 if(!R.length)return null;
 let best=null;
 function attempt(A){
  if(!A||A.length!==R.length||!valid24(A)||!limit25(A,n,marks))return;
  const m=space29(A);
  if(m.internal.largest>Math.max(360000,prev.internal.largest+70000)||m.loss>prev.loss||m.end>prev.end||m.gap.largest>Math.max(360000,prev.gap.largest+75000))return;
  let cost=m.end*W+1.5*m.gap.area+m.gap.largest-m.neat*(strategy27===2?55000:12000);
  if(!best||cost<best.cost)best={A,m,cost};
 }
 attempt(R);
 let movable=R.map(q=>({...q}));
 compact24(movable);attempt(movable);
 if(R.length<=65&&(!best||best.m.end>=prev.end-100)){
  for(let k=0;k<5;k++){
   let arr=[],order=R.slice().sort(k<2?(a,b)=>a.x-b.x||a.y-b.y:sort28);
   for(let b of order){
    let q=put24(k%2?variants24(...b.a):[b],arr,k%4,()=>.5);
    if(!q)break;
    arr.push(q);arr.sort((a,b)=>a.y-b.y)
   }
   attempt(arr)
  }
 }
 return best
}
function rebuild29(c,bins,extra){
 let notes=bins.map((A,i)=>under25(type25(c,i),()=>{
  let a=A.slice().sort((p,q)=>p.x-q.x||p.y-q.y).map((p,seq)=>({...p,seq}));
  const m=measure28(a);
  return {A:a,metric:m,original:c.notes?.[i]?.metric||m,shift:null}
 }));
 bins=notes.map(n=>n.A);
 let last=bins.at(-1),tail=c.tail.map(t=>t.type===c.types.at(-1)?{...t,A:last,span:span23(last),max:Math.max(...last.map(p=>p.h))}:t);
 return {...c,...under25(project.type,()=>quality24(bins)),bins,notes,tail,neat:regular27(bins),count:bins.reduce((s,A)=>s+A.length,0),span:bins.reduce((s,A)=>s+span23(A),0),...extra}
}

function log29(c,n){
 const a=c.cross;if(!a)return '';
 const m=a.moves.filter(v=>v.from===n||v.to===n),s=a.stats[n];
 return '<p><b>跨柜补位</b>　'+(s?'复查后续 '+(c.bins.length-n-1)+' 柜，找到 '+s.fit+' 组可放入的候选。':(n===c.bins.length-1?'末柜只向前柜补位。':'已复核后续柜及调出柜。'))+
 (m.length?'调入 / 调出 '+m.length+' 组。':'本柜没有跨柜调拨记录。')+'</p>'+
 (m.length?table(['调拨箱号','来源 → 目标','落地长 × 宽 mm','目标 X / Y mm'],m.map(({q,from,to})=>[false,name(q.a),(from+1)+' → '+(to+1),q.l+' × '+q.w,q.x+' / '+q.y])):'')
}

// A clear lane counts even if it opens all the way to the door.
// The last bin is deliberately allowed a clear unloading end.
const clone30=A=>A.map(p=>({...p}));
function scan30(A,last){
 const end=span23(A),limit=last?end:L;
 const gap=holes28(A.concat({x:limit,y:0,l:1,w:W})),inside=holes28(A);
 const free=limit*W-area23(A),regular=regular27([A]);
 const top=Math.max(...A.map(p=>p.h)),loss=top-(A.find(p=>!p.x&&!p.y)?.h||0);
 const drift=A.reduce((s,p)=>s+gap30(p,A),0);
 const rise=A.reduce((s,p)=>s+A.reduce((v,q)=>v+(q.x+q.l<=p.x?Math.max(0,p.h-q.h-150)*dy(p,q):0),0),0);
 const score=(last?end*W*.48:free*1.16)+gap.largest*.45+inside.largest*.45+inside.area*.6+drift*240+
   rise*.045-(strategy27===2?95000:16000)*regular-A.reduce((s,p)=>s+affinity29(p)*18000,0);
 return {gap,inside,free,end,regular,loss,score,drift}
}
function gap30(p,A){return gap(p,A,'x')[0]+gap(p,A,'y')[0]}
function settle30(input,n,marks){
 let A=clone30(input);
 for(let k=0;k<=A.length;k++){
  let changed=false;
  for(let p of A.slice().sort((a,b)=>a.x-b.x||a.y-b.y)){
   if(p.a.some(id=>marks?.get(id)?.acts.includes('pin')))continue;
   for(let key of ['x','y']){
    const d=gap(p,A,key)[0];if(!d)continue;
    p[key]-=d;
    if(valid24(A)&&limit25(A,n,marks))changed=true;
    else p[key]+=d
   }
  }
  if(!changed)break
 }
 return A
}
function inspect30(c){
 return c.bins.map((A,i)=>under25(type25(c,i),()=>scan30(A,i===c.bins.length-1)))
}

// Rebuild a short section at the door with different first rows and rotations.
// This produces different openings for the next full scan, without changing stack membership.
function reflow30(A,n,last,round,marks){
 if(A.length<2||A.length>100)return A;
 const init=scan30(A,last);
 let best=A,bestScore=init.score;
 for(let k=0;k<16;k++){
  
  const edge=init.end-[2200,3700,5400,init.end][(round+k)%4];
  const arr=clone30(A.filter(p=>p.x+p.l<=edge)).sort((a,b)=>a.y-b.y);
  const tail=A.filter(p=>p.x+p.l>edge);
  let by=[sort28,(a,b)=>area24(b)-area24(a),(a,b)=>b.w-a.w,(a,b)=>a.x-b.x][Math.floor(k/4)];
  tail.sort(by);
  if(round>1&&tail.length>2)tail.splice(1,0,tail.splice((round+k)%tail.length,1)[0]);
  for(let p of tail){
   let q=put24(variants24(...p.a),arr,(k+round)%4,()=>.5);
   if(!q)break;
   arr.push(q);arr.sort((a,b)=>a.y-b.y)
  }
  if(arr.length!==A.length||!valid24(arr)||!limit25(arr,n,marks))continue;
  const next=settle30(arr,n,marks),s=scan30(next,last);
  if(s.loss>init.loss||s.inside.largest>Math.max(450000,init.inside.largest)||s.end>init.end+100||
     strategy27===2&&s.regular<init.regular-.5)continue;
  if(s.score<bestScore-1000){best=next;bestScore=s.score}
 }
 return best
}
function save30(c,bins,marks){
 let r=finalize25({...c,bins},marks);
 if(r.bins.length===c.bins.length&&r.grade25>c.grade25)return null;
 if(!checkAll25(r)||!r.bins.every((A,i)=>limit25(A,i,marks)))return null;
 return r
}
function audit30(base,c,steps,why,started,marks){
 const before=positions22(base.bins),after=positions22(c.bins);
 const earlier=base.cross?.moves||[],moved=new Map(earlier.map(v=>[v.q.id,v.from]));
 const moves=[],snaps=[];
 for(let A of c.bins)for(let q of A){
  const prev=before.get(q.id),now=after.get(q.id),from=moved.get(q.id)??prev.n;
  if(from!==now.n)moves.push({from,to:now.n,q});
  else if(prev.x!==q.x||prev.y!==q.y)snaps.push({n:now.n,ids:q.a,x:prev.x,y:prev.y,tx:q.x,ty:q.y})
 }
 const check={steps:steps.slice(),why,ms:Math.round(performance.now()-started),snaps,
  before:inspect30(base),after:inspect30(c)};
 const out=rebuild29(c,c.bins,{check30:check,cross:{moves,stats:[]},title:base.title+' · 自动复查'});
 if(!checkAll25(out)||!out.bins.every((A,i)=>limit25(A,i,marks)))throw Error('整单复查失败，保留上一轮方案。');
 out.trace31=history31.slice();return out
}
function step34(r,changed=false,extra=0){
 return {round:r.label,targets:r.rows.map(a=>a.n),transfers:r.moves.length+extra,changed:changed||!!r.moves.length,scans:r.scans}
}
async function cycle30(base,marks,started,notify=progress27,checkpoint=()=>{}){
 const steps=[],seen=new Set();
 const key=v=>v.types.join(',')+'|'+v.bins.map(A=>A.map(p=>[p.a.join('+'),p.x,p.y,+p.r,+p.u,p.ox,p.oy].join(':')).sort().join(';')).join('|');
 let c=base,stale=0,retried=false;
 // No layout is reviewed, saved, or used to start another round until this search is exhausted.
 async function gate(trial,label,extra=0){
  const {c:next,record,why}=await sweep34(trial,marks,notify,label);
  const id=key(next),changed=key(c)!==id;
  c=next;
  steps.push(step34(record,changed,extra));
  if(!seen.has(id)){
   seen.add(id);
   checkpoint(audit30(base,c,steps,why,started,marks));
   return true
  }
  return false
 }
 await gate(base,'初排');
 for(let round=1;;round++){
  const label='第 '+round+' 轮';
  notify(label+'自动复查 · 柜内收紧与重新组合');
  await new Promise(r=>setTimeout(r,0));
  let bins=c.bins.map(A=>clone30(A)),extra=0;
  for(let n=0;n<bins.length;n++){
   const win=n<bins.length-1?front30({...c,bins},n,marks):null;
   if(win){
    bins[n]=win.dest;
    if(win.rest.length)bins[win.j]=win.rest;else bins.pop();
    extra++;
    break
   }
   bins[n]=under25(type25(c,n),()=>reflow30(bins[n],n,n===bins.length-1,round,marks))
  }
  const trial=key({...c,bins})!==key(c)?save30(c,bins,marks):null;
  if(await gate(trial||c,label,trial?extra:0)){stale=0;continue}
  if(++stale<3)continue;
  if(!retried&&!marks?.size&&c.bins.length>1){
   retried=true;
   notify('重新分柜 · 尝试腾空或缩小末柜');
   const alt=under25(project.type,()=>{
    for(const small of [false,true]){
     if(small&&!c.grade25)break;
     const v=reduce24(c.bins.map(A=>structuredClone(A)),small);
     if(!v)continue;
     const trial=save30(c,v,marks);
     if(trial&&spec31(trial,c)<0)return trial
    }
   });
   frame31(alt||c,'重新分柜',3,alt?'重新组合后采用 '+mix25(alt)+'。':'未找到更少柜或更小的末柜。',c.bins.length-1,!alt);
   if(alt){await gate(alt,'重新分柜');stale=0;continue}
  }
  break
 }
 return audit30(base,c,steps,'全部后柜已检查，未找到可继续前移的箱位',started,marks)
}

function same30(p,q){return q&&p.id===q.id&&p.x===q.x&&p.y===q.y&&p.r===q.r&&p.u===q.u&&p.ox===q.ox&&p.oy===q.oy}

// Also try a complete width-matched row at the closed end. This permits
// a taller pair from a later container without leaving it at the door.
function front30(c,n,marks){
 const A=c.bins[n],room=sizes25[type25(c,n)][0]-span23(A),peak=Math.max(...A.map(q=>q.h));
 if(room<50||marks?.size)return null;
 let best;
 for(let j=c.bins.length-1;j>n;j--){
  const D=c.bins[j];
  if(D.length>100)continue;
  const options=under25(type25(c,n),()=>D.flatMap(b=>variants24(...b.a)).filter(b=>b.l<=room&&b.h>=peak-80));
  for(const a of options)for(let b of [null,...options]){
   
   if(b&&(a.id===b.id||a.l!==b.l||a.h<b.h)||a.w+(b?.w||0)!==W||a.h<peak)continue;
   const row=[{...a,x:0,y:0}];if(b)row.push({...b,x:0,y:a.w});
   const dest=row.concat(A.map(q=>({...q,x:q.x+a.l})));
   if(!under25(type25(c,n),()=>row.every(q=>align24(q,dest))&&valid24(dest)))continue;
   let rest=D.filter(q=>!row.some(v=>q.id===v.id));
   if(!rest.length&&j!==c.bins.length-1)continue;
   const ok=under25(type25(c,j),()=>{
    if(!rest.length)return true;
    rest=clone30(rest);compact24(rest);
    return valid24(rest)&&holes28(rest).largest<=Math.max(360000,holes28(D).largest)&&measure28(rest).loss<=measure28(D).loss
   });
   if(!ok)continue;
   const value=(rest.length?span23(D)-span23(rest):span23(D))-a.l;
   if(rest.length&&value<0)continue;
   if(!best||best.value<value)best={j,rest,dest,value}
   if(best&&value>=0)return best
  }
 }
 return best
}


// Keep only footprint geometry and measured values. No drawing or test is reconstructed from the final arrangement.
let reference31=null,history31=[];
const spec31=(a,b)=>a.bins.length-b.bins.length||a.grade25-b.grade25;
function frame31(c,title,phase,why,focus,identical=false){
 const prev=history31.at(-1);
 const state=identical&&prev?prev.state:{
  bins:c.bins.map(A=>A.map(({id,a,x,y,l,w,h,r,u,ox,oy})=>({id,a,x,y,l,w,h,r,u,ox,oy}))),
  types:c.types.slice(),neat:regular27(c.bins),tests:c.tail.map(t=>({type:t.type,ok:!!t.A,reason:t.reason,split:t.split,span:t.span}))
 };
 history31.push({title,phase,why,focus,state});
}
function checked31(c,marks){return checkAll25(c)&&c.bins.every((A,n)=>limit25(A,n,marks))}
function decide31(a,b){
 const spec=spec31(a,b);
 if(spec)return spec;
 const score=c=>c.bins.slice(0,-1).reduce((acc,A,i)=>acc+under25(type25(c,i),()=>scan30(A,false).score),0);
 return score(a)-score(b)||select28(a,b)
}
// Try moving tall groups intact into earlier bins, only committing a full verified change.
function lower31(c,marks){
 let n=c.bins.length-1;
 if(!n||!c.grade25)return;
 let bins=c.bins.map(clone30),changed=false;
 const candidates=bins[n].slice().sort((a,b)=>Number(b.a.some(id=>box(id)[3]>2280))-Number(a.a.some(id=>box(id)[3]>2280))||b.h-a.h||area24(b)-area24(a));
 for(let p of candidates){
  if(bins[n].length<2)break;
  if(p.a.some(i=>marks?.has(i)))continue;
  let best=null;
  for(let i=0;i<n;i++)under25(type25(c,i),()=>{
   let A=bins[i];
   for(let v of variants24(...p.a))for(let z of slots29(A,v,L)){
    let dest=A.concat(z);
    if(!valid24(dest)||!limit25(dest,i,marks))continue;
    const q=scan30(dest,false);
    const score=q.score+q.loss*9000+z.x*5;
    if(!best||score<best.score)best={i,dest,score}
   }
  });
  if(!best)continue;
  const rest=under25(type25(c,n),()=>{
   const a=bins[n].filter(q=>q.id!==p.id).map(q=>({...q}));
   for(let z of a.slice().sort((p,q)=>p.x-q.x||p.y-q.y))for(let k of ['x','y','x'])z[k]-=gap(z,a,k)[0];
   for(let z of a)if(z.a.length>1&&!align24(z,a,true)&&!align24(z,a))return;
   if(valid24(a)&&limit25(a,n,marks))return a
  });
  if(!rest)continue;
  bins[n]=rest;bins[best.i]=best.dest;changed=true;
  if(rest.every(z=>z.a.every(id=>box(id)[3]<=2280))&&area23(rest)<=5700*W){
   const t=save30(c,bins,marks);
   if(t&&t.grade25===0)return result28(t,marks)
  }
 }
 if(!changed)return;
 let next=save30(c,bins,marks);
 if(next&&spec31(next,c)<0)return result28(next,marks)
}
function prepare31(source,marks){
 const bins=source.bins.map((A,i)=>under25(type25(source,i),()=>settle30(A,i,marks)));
 const next=rebuild29(source,bins,{});
 return checked31(next,marks)?next:source
}
// Subtract each footprint without partitioning adjacent free strips. Retain overlapping
// maximal rectangles: a step-shaped opening can be deeper than the door clearance.
function free33(A){
 let free=[{x:0,y:0,r:L,t:W}];
 for(const p of A){
  const right=p.x+p.l,top=p.y+p.w,next=[];
  for(const f of free){
   if(f.x>=right||f.r<=p.x||f.y>=top||f.t<=p.y){next.push(f);continue}
   if(p.x>f.x)next.push({...f,r:p.x});
   if(p.y>f.y)next.push({...f,t:p.y});
   if(right<f.r)next.push({...f,x:right});
   if(top<f.t)next.push({...f,y:top})
  }
  free=next.filter((f,i)=>!next.some((g,j)=>i!==j&&g.x<=f.x&&g.y<=f.y&&g.r>=f.r&&g.t>=f.t&&
   (j<i||g.x<f.x||g.y<f.y||g.r>f.r||g.t>f.t)))
 }
 return free.sort((a,b)=>a.x-b.x||a.y-b.y)
}
function* places33(A,v,free,marks){
 const seen=new Set(),stack=v.a.length===2;
 for(const f of free){
  const r=f.r-v.l,t=f.t-v.w;
  if(r<f.x||t<f.y)continue;
  const xs=new Set([f.x,r]),ys=new Set([f.y,t]);
  // Include positions where an upper carton meets an adjacent layer or a marked mate.
  if(stack||marks?.size){
   const top=stack?layer24(v,v.a[1]):v;
   const dxs=[0,v.l-top.l],dys=[0,v.w-top.w];
   for(const q of A)for(const id of q.a){
    const z=layer24(q,id);
    for(const off of dxs)for(const x of [z.x+z.l-off,z.x-off,z.x-top.l-off,z.x+z.l-top.l-off,z.x+z.l-off-1,z.x-top.l-off+1])
     if(x>=f.x&&x<=r)xs.add(x);
    for(const off of dys)for(const y of [z.y+z.w-off,z.y-off,z.y-top.w-off,z.y+z.w-top.w-off,z.y+z.w-off-1,z.y-top.w-off+1])
     if(y>=f.y&&y<=t)ys.add(y)
   }
  }
  for(const x of xs)for(const y of ys){
   const k=x*W+y;if(seen.has(k))continue;seen.add(k);
   const p={...v,x,y};
   if(align24(p,A))yield p
  }
 }
}
// Verify the donor after removing a group. Keep a pinned group intact and restore
// upper-layer contact when removing a neighbouring box exposes a stack.
function source33(A,p,ids,n,marks){
 const rest=clone30(A.filter(q=>q.id!==p.id));
 const spare=p.a.find(id=>!ids.includes(id));
 if(spare){
  const layer=layer24(p,spare),v=variants24(spare).find(q=>q.r===layer.r);
  if(!v)return null;
  rest.push({...v,x:p.x,y:p.y})
 }
 if(!rest.length)return [];
 function check(a){
  if(!a||a.length!==rest.length)return;
  for(const q of a)if(!align24(q,a,true)&&!align24(q,a))return;
  if(!valid24(a)||!limit25(a,n,marks))return;
  return settle30(a,n,marks)
 }
 let moved=check(clone30(rest));if(moved)return moved;
 const compact=clone30(rest);compact24(compact);
 moved=check(compact);if(moved)return moved;
 for(let mode=0;mode<4;mode++){
  let arr=[];
  for(const b of rest.slice().sort(mode<2?sort28:(a,b)=>a.x-b.x||a.y-b.y)){
   let z=put24(variants24(...b.a),arr,mode,()=>.5);
   if(!z)break;
   arr.push(z);arr.sort((a,b)=>a.y-b.y)
  }
  moved=check(arr);if(moved)return moved
 }
 return null
}
function choose33(c,n,marks,split,record){
 const A=c.bins[n],free=free33(A);
 if(!free.length)return null;
 let win=null;
 for(let j=c.bins.length-1;j>n;j--){
  const D=c.bins[j];
  for(const p of D){
   if(split&&(p.a.length!==2||p.a.some(i=>marks?.has(i))))continue;
   if(!split&&p.a.some(i=>marks?.get(i)?.acts.some(t=>t==='pin'||t==='bin'&&marks.get(i).targetBin!==n)))continue;
   for(const ids of (split?[[p.a[1]],[p.a[0]]]:[p.a])){
    record.tried++;
    let rest,checked=false;
    for(const v of variants24(...ids)){
     if(checked&&!rest)break;
     for(const z of places33(A,v,free,marks)){
      record.fits++;
      const dest=A.concat(z);
      if(!limit25(dest,n,marks)||!valid24(dest))continue;
      if(!checked){
       checked=true;
       rest=under25(type25(c,j),()=>source33(D,p,ids,j,marks));
       if(rest&&!rest.length&&marks?.size&&c.bins.slice(j+1).some((a,k)=>!limit25(a,j+k,marks)))rest=null;
      }
      if(!rest)break;
      const end=span23(dest);
      const score=(!rest.length?1e12:0)+area24(z)*2-end*W*.38-z.x*280-z.y*80+
        (strategy27===2?regular27([dest])*35000:0)+z.h*(1-z.x/L)*90+(j-n)*1000;
      if(!win||score>win.score)win={dest,rest,j,n,z,score,split};
      if(!marks?.size&&z.x===0&&z.y===0)break
     }
    }
   }
  }
 }
 return win
}
function potential33(c){return c.bins.reduce((s,A,i)=>s+i*A.reduce((a,p)=>a+p.a.length,0),0)}
function apply33(c,win,marks){
 const {n,j,dest,rest}=win;
 let bins=c.bins.slice();
 bins[n]=under25(type25(c,n),()=>settle30(dest,n,marks));
 if(rest.length)bins[j]=rest;else bins.splice(j,1);
 const last=bins.length-1;
 let next;
 if(j===c.bins.length-1||!rest.length){
  next=under25(project.type,()=>finalize25({...c,bins},marks))
 }else next={...c,bins};
 if(spec31(next,c)>0||potential33(next)>=potential33(c)||!checked31(next,marks))throw Error('跨柜复核异常，请检查逐箱限制。');
 return next
}
async function sweep34(base,marks,notify,label,final=false){
 size25(project.type);
 if(!checked31(base,marks))throw Error('输入排法没有通过整单复核。');

 let c=prepare31(base,marks);
 const moves=[];
 const record={label,tried:0,fits:0,scans:0,rows:[],moves};
 frame31(c,final?'扫描全部空位':label+' · 强制补位',3,'从第 1 柜开始，按实际长宽核对所有后柜的货物，含门侧和不规则空位。',0);
 for(;;){
  let win=null;
  record.scans++;record.rows=[];
  // An accepted transfer strictly decreases the sum of the carton container indices.
  // Restart at the first container, including every hole created in the donor.
  for(let n=0;n<c.bins.length-1;n++){
   for(const split of [false,true]){
    if(!split)notify(label+' · 第 '+record.scans+' 轮补位 · 检查第 '+(n+1)+' 柜与后续 '+(c.bins.length-1-n)+' 柜 · 已调拨 '+moves.length+' 次');
    if(!split&&n===0)await new Promise(r=>setTimeout(r,0));
    let row=record.rows[n]??={n,tried:0,fits:0};
    const a=record.tried,b=record.fits;
    win=under25(type25(c,n),()=>choose33(c,n,marks,split,record));
    row.tried+=record.tried-a;row.fits+=record.fits-b;
    if(win)break
   }
   if(win)break
  }
  if(!win)break;
  const {n,j,z,split}=win,prior=mix25(c);
  c=prepare31(apply33(c,win,marks),marks);
  const q=c.bins[n].find(v=>v.id===z.id);
  moves.push({q,from:j,to:n,split});

  frame31(c,(final?'':label+' · ')+'补位 '+moves.length,3,name(q.a)+(split?' 从自动叠组拆出':'')+' 从第 '+(j+1)+' 柜移到第 '+(n+1)+' 柜，位置 X '+q.x+'、Y '+q.y+' mm。'+
   (prior===mix25(c)?'':prior+' → '+mix25(c)+'。')+'复核后，从第 1 柜重新扫描。',n)
 }
 const why=c.bins.length===1?'仅一柜，无后柜可调入':'逐柜复查完成，未找到可继续前移的箱位';
 if(!checked31(c,marks))throw Error('补位后整单复核未通过');
 record.complete=true;
 frame31(c,final?'补位复核':label+' · 查完全部后柜',3,why+'。扫描 '+record.scans+' 轮，调拨 '+moves.length+' 次。'+record.rows.map(r=>'第 '+(r.n+1)+' 柜：'+(r.fits?'余位有尺寸匹配，但未通过贴靠、标注或调出柜复核。':'没有符合剩余长宽和方向的后柜货物。')).join(' '),0);
 c={...c,passes34:[...(base.passes34||[]),record],fill33:record};
 return {c,record,why}
}
async function close33(base,marks,notify,started){
 history31=(base.trace31||[]).filter(f=>f.phase!==4);
 const {c,record,why}=await sweep34(base,marks,notify,'终稿',true);
 const steps=[...(base.check30?.steps||[]),step34(record)];
 const audit=audit30(base,c,steps,why,started,marks);
 if(base.check30){
  audit.check30.before=base.check30.before;
  audit.check30.snaps=[...base.check30.snaps,...audit.check30.snaps]
 }
 audit.cross={moves:[...(base.cross?.moves||[]),...record.moves],stats:[]};
 frame31(c,'终稿复核',4,B.length+' 箱齐全、无重复。已按实际柜型复核尺寸、方向、堆叠、贴靠及门端预留。'+why+'。',undefined,true);
 audit.trace31=history31.slice();
 return audit
}

let begin30=0;
async function run30(job,notify,snapshot=()=>{},start=performance.now()){
 begin30=start;history31=[];
 const annotated=!!job,marks=job?.marks;
 let result,raw;
 if(annotated){
  size25(project.type);
  let m=await optimize22(job.bins,marks,n=>notify('按标注复查第 '+fmt(n)+' 种排法'));
  raw=result28(finalize25(m,marks),marks)
 }else{
  result=await preliminary29();raw=result.best
 }
 const save=next=>snapshot(annotated?next:{...result,best:next,tries:[next]});

 const last=raw.bins.length-1;
 const reason=raw.tail.find(t=>!t.A)?.reason;
 frame31(raw,'核对初排',0,(annotated?'按标注重排。':'本次整单试排 '+result.attempted+' 次，'+result.passed+' 次通过初检。')+'先核对柜数、柜型和最大空位。',last);
 frame31(raw,'末柜试装',1,reason?'小柜试装受阻：'+reason+'。继续检查前柜余位及其他整单方案。':'末柜已通过 '+type25(raw,last)+' 高度及摆放检查。',last,true);
 let seed=raw,options=annotated?[raw]:result.tries.slice();
 if(!annotated&&reference31&&checked31(reference31,null))options.push(reference31);
 let alternative=options.sort((a,b)=>spec31(a,b)||select28(a,b))[0];
 if(spec31(alternative,raw)<0)seed=alternative;
 notify('审核柜型 · 试移超高件并复核全部柜位');
 if(raw.grade25){
  const lower=lower31(raw,marks);
  if(lower&&checked31(lower,marks)&&spec31(lower,raw)<0){
   frame31(lower,'前移与换柜',2,'将末柜货物调往前柜，再按实际柜高试装。'+mix25(raw)+' → '+mix25(lower)+'。',last);
   if(decide31(lower,seed)<0)seed=lower
  }
 }
 const oldMix=mix25(raw);
 const why=spec31(seed,raw)<0?'选用 '+mix25(seed)+'，放弃 '+oldMix+'。柜数和柜型优先，随后比较前柜空位，再按策略取舍。':'通过复核的候选中未找到更少柜或更小末柜。继续检查可调拨的箱组。';
 frame31(seed,'整单比选',2,why,seed.bins.length-1);

 notify('扫描跨柜空位 · 复核来源柜与目标柜');
 await new Promise(r=>setTimeout(r,0));
 const initial=seed;
 const rounds32=[];
 const next=await cycle30(initial,marks,start,notify,item=>{
  if(!annotated&&rounds32.length<32){
   rounds32.push(item)
  }
  save(item)
 });
 frame31(next,'终稿复核',4,B.length+' 箱齐全、无重复。按实际柜型核对尺寸、叠放、旋转、贴靠及门端预留。'+next.check30.why+'。',undefined);
 next.trace31=history31.slice();
 if(annotated)return close33(next,marks,notify,start);
 // A preliminary layout cannot go directly into the comparison pool.
 const tries=[next],saved=history31;
 for(const [i,trial] of result.tries.entries()){
  if(trial===seed||!checked31(trial,null))continue;
  history31=[];
  frame31(trial,'核对备选',0,'核对备选方案的整单箱位。',0);
  frame31(trial,'末柜试装',1,'末柜按实际柜型复核。',trial.bins.length-1,true);
  frame31(trial,'备选柜型',2,mix25(trial)+'。完成全柜补位后才能参与比选。',trial.bins.length-1,true);
  const {c,record,why}=await sweep34(trial,null,notify,'备选 '+(i+1)+' / '+result.tries.length);
  frame31(c,'备选复核',4,why+'。',0,true);
  tries.push(audit30(trial,c,[step34(record)],why,start,null))
 }
 history31=saved;
 return {...result,best:next,rounds32,tries}
}
async function solve19(){return run30(null,progress27)}

function chain29(bins,c,j,p,marks,old){
 const D=bins[j],A=D.filter(r=>r!==p);
 let best;
 for(let t=j+1;t<bins.length;t++){
  let F=bins[t],base=space29(F);
  for(let b of F){
   if(b.a.some(i=>marks?.has(i)))continue;
   let next;
   for(let v of variants24(...b.a)){
    if(v.l>p.l||v.w>p.w||area24(v)<area24(p)*.57)continue;
    for(let y of new Set([p.y,p.y+p.w-v.w])){
     let q={...v,x:p.x,y},R=[...A,q];
     if(!align24(q,R)||!valid24(R)||!limit25(R,j,marks))continue;
     let m=space29(R);
     if(m.internal.largest>Math.max(360000,old.internal.largest+70000)||m.loss>old.loss||m.gap.largest>Math.max(320000,old.gap.largest+75000))continue;
     if(next===undefined)next=under25(type25(c,t),()=>donor29(F,b,t,marks,base));
     if(!next)continue;
     const lost=next.m.gap.area-base.gap.area;
     if(lost>100000)continue;
     let bonus=(base.end-next.m.end)*W*.26-lost*.55+area24(q)*.16+(next.m.neat-base.neat)*(strategy27===2?40000:4000);
     let value=bonus+(old.gap.area-m.gap.area)*.55;
     if(!best||value>best.value)best={A:R,m,link:{from:t,to:j,q},replacement:next.A,value,bonus}
    }
   }
  }
 }
 return best
}

async function preliminary29(){
 size25(project.type);
 let bad=B.filter(([i])=>!variants24(i).length);
 if(bad.length)throw Error('超出可用尺寸或受旋转限制：'+bad.map(b=>label19(b[0])).join('、'));
 let seed=7215357,rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 let data=edges24(),tries=[],seen=new Set(),limit=Infinity,attempted=0,passed=0,firstCount,trialReduce=0;
 const rounds=B.length<18?48:B.length>600?8:B.length>240?34:B.length>150?86:410;
 for(let t=0;t<rounds;t++){
  
  if(t%16===0){progress27('整单试排 '+(t+1)+' / '+rounds);await new Promise(resolve=>setTimeout(resolve,0))}
  let mode=t===0?0:t%6+1;if(mode===6)mode=0;if(t===6)mode=-1;
  let G=groups24(data,t>=210&&t%2?2:mode,rnd),method=t%8;
  for(let p of G){
   let r=[p.h,p.area/1000,p.long,p.h+p.area/3600,Math.floor(p.h/300)*1000+p.long*.22,p.long+p.h*.4,p.h,p.area/1600+p.h][method];
   p.rank=r+(t<10?0:rnd()*(method===6?120:method===7?1450:350))
  }
  G.sort((a,b)=>b.rank-a.rank||b.area-a.area);G.byId=new Map(G.map(g=>[g.id,g]));
  let strips=t>=210||t%4!==1,rows=strips?strips24(G,t,rnd):G.map(g=>[g.v[0]]);
  if(strips&&method!==1&&method!==2)rows.sort((a,b)=>Math.max(...b.map(p=>p.h))-Math.max(...a.map(p=>p.h))||b.reduce((s,p)=>s+p.w,0)-a.reduce((s,p)=>s+p.w,0));
  if(t>=210)rows=special24(rows);let reduce=limit>1&&Number.isFinite(limit)&&t%4===3;
  if(reduce)trialReduce++;
  attempted++;
  let bins=pack24(G,t,rnd,rows,reduce?limit-1:limit);
  if(!bins)continue;
  bins.forEach(compact24);
  bins=bins.map(polish24);if(B.length<300)reassort24(bins);familyPairs24(bins);
  let ids=bins.flatMap(A=>A.flatMap(p=>p.a));
  if(ids.length!==B.length||new Set(ids).size!==B.length||!bins.every(valid24))continue;
  passed++;
  firstCount??=bins.length;
  limit=Math.min(limit,bins.length);
  let key=bins.map(A=>A.map(p=>[p.a.join('+'),p.x,p.y,+p.r,+p.u].join(':')).join(',')).join(';');
  if(seen.has(key))continue;seen.add(key);
  let stats=quality24(bins);
  let small=bins.findIndex(A=>span23(A)<=5700&&A.every(p=>p.h<=2280));
  if(small>=0&&L>5700)bins.push(bins.splice(small,1)[0]);
  let reduced=L>5700&&small>=0;
  tries.push({bins,...stats,reduced,count:G.length,title:(mode===-1?'全部落地':mode===0&&!(t>=210&&t%2)?'同底面':'相近规格')+' · '+(strips?'组合成排':'逐组补位')+' · 第 '+(t+1)+' 次'})
 }
 if(!tries.length)throw Error('未找到通过检查的排法，请检查尺寸及权限。');
 tries.sort((a,b)=>a.bins.length-b.bins.length||Number(b.reduced)-Number(a.reduced)||a.score-b.score);
 let best=tries[0];
 for(let base of tries.slice(0,B.length>200?1:6)){
  if(base.bins.length>best.bins.length||base.reduced!==best.reduced)continue;
  let bins=base.bins.map((A,i)=>tidy24(A,base.reduced&&i===base.bins.length-1));
  const r=quality24(bins);
  if(r.score<base.score-.1)tries.push({...base,bins,...r,title:base.title+' · 高件复排'})
 }
 tries.sort((a,b)=>a.bins.length-b.bins.length||Number(b.reduced)-Number(a.reduced)||a.score-b.score);
 best=tries[0];
 for(let small of [false,true]){
  if(small&&best.reduced)continue;
  let bins=reduce24(best.bins,small);
  if(!bins)continue;
  best={bins,...quality24(bins),reduced:small,count:best.count,title:small?'末柜改小复排':'腾空末柜复排'};
  tries.unshift(best)
 }
 progress27('末柜试装 · 校验柜高与拆叠…');
 await new Promise(resolve=>setTimeout(resolve,0));
 let final=[];
 for(let c of tries.slice(0,24)){
  
  final.push(result28(finalize25(c)));
  if(final.length%4===0)await new Promise(resolve=>setTimeout(resolve,0))
 }
 final.sort(select28);
 const base={tries:final,best:final[0],attempted,passed,trialReduce,firstCount};
 return strategy27===2?regularSearch27(base,tries,data):base
}


// Reorder complete sections without splitting a stack. Only accept legal improvements.
function polish24(A){
 let end=0,sections=[];
 for(let p of [...A].sort((a,b)=>a.x-b.x)){
  if(p.x>=end)sections.push({x:p.x,end:0,m:[],h:0,sum:0});
  let s=sections.at(-1);
  end=s.end=Math.max(end,p.x+p.l);s.m.push(p);s.sum+=p.h;s.h=Math.max(s.h,p.h)
 }
 if(sections.length<2)return A;
 let x=0,B=[];
 for(let s of sections.sort((a,b)=>b.h-a.h||b.sum/b.m.length-a.sum/a.m.length)){
  for(let p of s.m)B.push({...p,x:p.x+x-s.x,seq:B.length});
  x+=s.end-s.x
 }
 for(let p of B)if(!align24(p,B))return A;
 compact24(B);
 return valid24(B)&&quality24([B]).score<quality24([A]).score?B:A
}
function reassort24(bins){
 // Match equivalent upper cartons to their own product where the occupied geometry is unchanged.
 const P=bins.flat().filter(p=>p.a.length>1);
 for(let p of P)for(let q of P){
  if(p===q)continue;
  const i=p.a[1],j=q.a[1],a=box(i),b=box(j);
  if(a[1]!==b[1]||a[2]!==b[2]||a[3]!==b[3]||a[4]!==b[4]||!fit24(p.id,j,p.r,p.u)||!fit24(q.id,i,q.r,q.u))continue;
  const eq=(v,k)=>Number(!!family24(v)&&family24(v)===family24(k));
  if(eq(p.id,j)+eq(q.id,i)>eq(p.id,i)+eq(q.id,j)){p.a=[p.id,j];q.a=[q.id,i]}
 }
}
function reduce24(bins,small){
 let n=bins.length;
 if(!small&&n<2||small&&L===5700)return;
 if(!small&&bins.flat().reduce((s,p)=>s+area24(p),0)>(n-1)*W*L)return;
 let best;
 for(let ix of bins.map((_,i)=>i).sort((i,j)=>area23(bins[i])-area23(bins[j])).slice(0,6)){
  for(let mode=0;mode<4;mode++){
   let rest=bins.filter((_,i)=>i!==ix).map(A=>A.map(p=>({...p})).sort((a,b)=>a.y-b.y)),last=[];
   let order=bins[ix].slice().sort((a,b)=>mode===1?b.h-a.h:mode===2?a.x-b.x:mode===3?b.x-a.x:area24(b)-area24(a));
   let good=true;
   for(let p of order){
    let v=variants24(...p.a),found=false;
    for(let A of rest){
     let z=put24(v,A,mode);if(!z)continue;
     z.seq=A.length;A.push(z);A.sort((a,b)=>a.y-b.y);found=true;break
    }
    if(!found){
     if(!small||p.h>2280){good=false;break}
     let z=put24(v,last,mode);if(!z||z.x+z.l>5700){good=false;break}
     z.seq=last.length;last.push(z);last.sort((a,b)=>a.y-b.y)
    }
   }
   if(!good||small&&!last.length)continue;
   if(small)rest.push(last);
   if(!rest.every(valid24))continue;
   if(!best||quality24(rest).score<quality24(best).score)best=rest
  }
 }
 return best
}
function review24(A){
 let all=choice.bins.flat(),sing=all.filter(p=>p.a.length===1);
 let rev=[],spread=[],pairs=[],holes=[];
 for(let p of A){
  let prior=A.filter(q=>q.x+q.l<=p.x&&dy(q,p)>0).sort((a,b)=>b.x+b.l-a.x-a.l)[0];
  if(prior&&p.h>prior.h+150)rev.push(name(p.a)+' 比前方 '+name(prior.a)+' 高 '+(p.h-prior.h)+' mm');
  let others=all.filter(q=>q!==p&&q.h===p.h&&Math.min(q.l,q.w)===Math.min(p.l,p.w)&&Math.max(q.l,q.w)===Math.max(p.l,p.w));
  if(others.length&&!others.some(q=>A.includes(q)&&touch22(p,q)))spread.push(name(p.a));
  if(p.a.length===1)for(let q of sing)if(q!==p&&variants24(p.id,q.id).length)pairs.push(name([p.id])+' 下 / '+name([q.id])+' 上');
 }
 // Search real open rectangles between existing boxes; ignore the free space beyond the load.
 let end=span23(A),bestHole,budget=60000;
 for(let x of new Set([0,...A.map(p=>p.x+p.l)]))for(let y of new Set([0,...A.map(p=>p.y+p.w)])){
  if(x>=end||y>=W||A.some(p=>p.x<=x&&x<p.x+p.l&&p.y<=y&&y<p.y+p.w))continue;
  for(let q of all){if(--budget<0)break;
   if(A.includes(q)&&q.x<=x)continue;
   for(let v of variants24(...q.a)){
    if(x+v.l>end||y+v.w>W||area24(v)<=(bestHole?.area||0))continue;
    let z={...v,x,y};
    if(A.some(p=>dx(z,p)&&dy(z,p))||!align24(z,A))continue;
    bestHole={area:area24(z),label:name(q.a)+' 可试放在 X '+x+'、Y '+y}
   }
  }
 }
 if(bestHole)holes.push(bestHole.label);if(budget<0)holes.push('本轮仅抽查部分补位点');
 return [['高度倒序（超过 150 mm）',rev],['同规格未紧邻',spread],['可再试叠放',pairs],['内部可补位',holes]]
}

function familyPairs24(bins){
 let map=new Map();
 for(let p of bins.flat())if(p.a.length===2){
  let sig=p.a.map(i=>box(i).slice(1).join(':'));
  if(sig[0]===sig[1]){
   let a=map.get(sig[0])||[];a.push(p);map.set(sig[0],a)
  }
 }
 for(let ps of map.values()){
  let ids=ps.flatMap(p=>p.a).sort((i,j)=>family24(i).localeCompare(family24(j))||i-j);
  if(ps.every((p,k)=>fit24(ids[k*2],ids[k*2+1],p.r,p.u))){
   ps.forEach((p,k)=>{p.id=ids[k*2];p.a=ids.slice(k*2,k*2+2)})
  }
 }
}
function special24(rows){
 const strength=row=>{
  let w=0,mx=0,mn=Infinity,h=0;
  for(let p of row){w+=p.w;mx=Math.max(mx,p.l);mn=Math.min(mn,p.l);h+=p.h}
  return h/row.length+(w===W&&mx-mn<=100?570:w>=W-100&&mx-mn<=120?230:0)
 };
 rows.sort((a,b)=>strength(b)-strength(a));
 return rows
}


// Last pass: keep cabinet membership, retry a high-to-low order. Keep each original as a legal fallback.
function tidy24(A,small){
 if(A.length>90||A.length<2||B.length>350)return A;
 let best=A;
 function rank(C){
  
  return quality24([C]).score
 }
 let current=rank(A);
 let seed=9973,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let t=0;t<64;t++){
  let G=A.map(p=>({id:p.id,v:variants24(...p.a),area:area24(p),h:p.h,fam:family24(p.id),rank:p.h+(t<6?0:rand()*550)}));
  G.sort((a,b)=>b.rank-a.rank||b.area-a.area);G.byId=new Map(G.map(g=>[g.id,g]));
  let rows=t%2?strips24(G,t,rand):G.map(g=>[g.v[0]]);
  let bins=pack24(G,t,rand,rows,1);
  if(!bins)continue;
  let C=bins[0];compact24(C);
  if(!valid24(C)||small&&span23(C)>5700)continue;
  let score=rank(C);
  if(score<current){best=C;current=score}
 }
 return best
}


const label19=i=>project?project.rows[i-1].label:i,external19=(a,sep='、')=>a.map(label19).join(sep);
function fileMeta(p){
 return [p.proj,p.ord&&!p.proj.includes(p.ord)?p.ord:'',p.client&&!p.proj.includes(p.client)?p.client:''].filter(Boolean)
}
function cabinet(){return type25()+' · '+String(bin+1).padStart(2,'0')+'/'+choice.bins.length+' 柜'}
function info19(){return fileMeta(project).join('  ·  ')+'  |  '+cabinet()+(choice===choices.best?'':' · 试排 '+(choices.tries.indexOf(choice)+1))}

const span23=A=>Math.max(...A.map(p=>p.x+p.l));
const area23=A=>A.reduce((n,p)=>n+p.l*p.w,0);
const pct23=(A,len=L)=>(100*area23(A)/((len+100)*W)).toFixed(1)+'%';
function checks23(A){
 const ids=choice.bins.flatMap(b=>b.flatMap(p=>p.a)),seen=new Set(ids);
 return [
 ['全单 '+B.length+' 箱齐全，无重复',ids.length===B.length&&B.every(([i])=>seen.has(i))],
 ['方向符合逐箱限制',A.every(p=>p.a.every(i=>!layer24(p,i).r||can(i,0)))],
 ['落地和承放符合限制',A.every(p=>p.a.length===1||can(p.id,2)&&can(p.a[1],1))],
 ['全托底、齐边，叠高 ≤ '+fmt(Math.min(2540,H))+' mm',A.every(p=>p.a.length===1||fit24(p.id,p.a[1],p.r,p.u)&&align24(p,A,true))],
 ['本柜无重叠',A.every((p,j)=>!A.slice(j+1).some(q=>dx(p,q)&&dy(p,q)))],
 ['上层前方或侧面有实际贴靠',A.every(p=>p.a.length===1||contact24(p,A))],
 ['全部柜位按实际柜型复核',checkAll25(choice)],
 ['本柜不越界，门端至少留 100 mm',A.every(p=>p.x>=0&&p.y>=0&&p.x+p.l<=L&&p.y+p.w<=W)]
 ]
}


function positions22(bins){
 const m=new Map();
 bins.forEach((A,n)=>A.forEach(p=>p.a.forEach((id,k)=>m.set(id,{...p,...layer24(p,id),id:p.id,n,k,h:p.h,base:p}))));
 return m
}
const same22=(a,b)=>a&&b&&['x','y','z','r','n','l','w'].every(k=>Number(a[k])===Number(b[k]))&&a.a.join()===b.a.join();
function touch22(a,b){
 return a.n===b.n&&a.id!==b.id&&((dx(a,b)>0&&(a.y+a.w===b.y||b.y+b.w===a.y))||(dy(a,b)>0&&(a.x+a.l===b.x||b.x+b.l===a.x)))
}
async function optimize22(base,marks,progress=()=>{}){
 const old=positions22(base),N=base.length,fail=(id,msg)=>{throw Error(label19(id)+'#：'+msg)},get=id=>marks.get(id)||{},has=(id,key)=>get(id).acts?.includes(key);
 const done=new Set(),G=[],of=new Map();
 function make(a){
  let [id,l,w]=box(a[0]),anchor,turn=null,at=null,origin=old.get(id);
  const g={id,l,w,a,h:0,kg:0,turn:a.every(i=>can(i,0)),flags:new Set(),links:[],home:origin.n};
  for(let i of a){
   let m=get(i);
   g.h+=box(i)[3];g.kg+=box(i)[4];done.add(i);of.set(i,g);
   for(let t of m.acts||[])g.flags.add(t);
   if(m.acts?.includes('pin')){
    anchor=m.pin?.base||m.pin;
    if(!anchor||anchor.a.join()!==a.join())fail(i,'锁定的位置与叠箱调整冲突。');
   }
   if(has(i,'bin')||has(i,'pin')){
    let v=has(i,'bin')?m.targetBin:m.pin.n;
    if(at!==null&&v!==at)fail(i,'同一叠组指定了不同柜号，请先拆组。');at=v
   }
   if(has(i,'near'))g.links.push(m.mate)
  }
  if(g.flags.has('left')&&g.flags.has('right')||g.flags.has('back')&&g.flags.has('door'))fail(id,'位置要求相互矛盾。');
  g.options=variants24(...a).filter(v=>a.every((i,k)=>{
    let r=k?v.u:v.r;
    return !(has(i,'turn')&&!r||has(i,'straight')&&r||anchor&&r!==!!(k?(anchor.u??anchor.r):anchor.r))
  }));
  g.rots=[...new Set(g.options.map(v=>v.r))];
  if(!g.rots.length)fail(id,'指定方向放不进当前柜型。');
  g.at=at;g.anchor=anchor;
  if(at!=null&&(!Number.isInteger(at)||at<0||at>=N))fail(id,'请指定已有柜号。');
  G.push(g)
 }
 let forced=new Set();
 for(let [id,m] of marks)if(has(id,'on')){
  let k=m.mate;
  if(!old.has(k)||k===id||forced.has(id)||forced.has(k))fail(id,'指定的叠箱对象无效或已经组对。');
  if(!can(id,1)||!can(k,2)||has(id,'floor')||has(id,'alone')||has(k,'alone')||has(k,'clear'))fail(id,'与上箱或下箱的叠放限制冲突。');
  if(!variants24(k,id).length)fail(id,'叠后超高、方向受限或底面不匹配。上箱须全托底，至少一边达到 95%。');
  forced.add(id);forced.add(k);make([k,id])
 }
 for(let A of base)for(let p of A){
  let [lo,hi]=p.a;
  if(hi&&!done.has(lo)&&!done.has(hi)&&!has(hi,'floor')&&!has(lo,'alone')&&!has(hi,'alone')&&!has(lo,'clear')&&get(lo).mate!==hi&&get(hi).mate!==lo)make([lo,hi]);
  else for(let i of p.a)if(!done.has(i))make([i])
 }
 for(let g of G)for(let id of g.links){
  let b=of.get(id);if(!b||b===g)fail(g.id,'请指定另一个箱号。');
  if(g.at!==null&&b.at!==null&&g.at!==b.at)fail(g.id,'相邻箱须在同一柜。');
  if(g.at===null)g.at=b.at;else b.at=g.at;
  if(!b.links.includes(g.id))b.links.push(g.id)
 }
 const totalArea=G.reduce((s,g)=>s+g.l*g.w,0);
 if(totalArea>N*L*W)throw Error('调整后落地面积超过现有 '+N+' 柜容量，请减少拆组或调整柜型。');
 let best=null,attempts=0,passed=0;
 function adjust24(p,g,A){
  for(let v of g.options)if(v.r===!!p.r){
   p.u=v.u;p.ox=g.anchor?.ox||0;p.oy=g.anchor?.oy||0;
   if(align24(p,A,!!g.anchor))return true
  }
  return false
 }
 function evaluate(bins){
  if(project){
   bins=bins.map(A=>A.map(p=>({...p})));
   for(let A of bins){
    for(let p of A){let g=of.get(p.id);if(!g||g.a.join()!==p.a.join()||!adjust24(p,g,A))return}
    if(!valid24(A))return
   }
  }
  if(bins.length!==N||bins.some(A=>!A.length))return;
  const pos=positions22(bins);
  if(pos.size!==B.length||bins.flat().reduce((s,p)=>s+p.a.length,0)!==B.length)return;
  let span=0,high=0,move=0,inward=0;
  for(let A of bins){
   const end=Math.max(...A.map(p=>p.x+p.l));span+=end;
   for(let [i,p] of A.entries()){
    let [lo,hi]=p.a,g=of.get(lo);
    if(!g||g.a.join()!==p.a.join()||!g.rots.includes(!!p.r)||p.l!==(p.r?g.w:g.l)||p.w!==(p.r?g.l:g.w)||p.h!==g.h||p.h>H||p.x<0||p.y<0||p.x+p.l>L||p.y+p.w>W)return;
    if(hi&&(!can(lo,2)||!can(hi,1)||!near(p,A,box(lo)[3]).some(t=>t>0)))return;
    for(let j=0;j<i;j++)if(dx(p,A[j])&&dy(p,A[j]))return;
    high+=p.x*p.h
   }
  }
  for(let [id] of B){
   let p=pos.get(id);if(!p)return;
   if(!same22(old.get(id),p))move++;
   let m=marks.get(id);if(!m)continue;
   let A=bins[p.n];
   if(has(id,'inward')){
    let prev=m.limit??old.get(id).x;
    if(prev>0?p.x>=prev:p.x!==0)return;
    inward+=p.x
   }
   if(has(id,'back')&&p.x!==0||has(id,'left')&&p.y!==0||has(id,'right')&&p.y+p.w!==W||has(id,'door')&&A.some(q=>q.x+q.l>p.x+p.l)||has(id,'pin')&&!same22(p,m.pin)||has(id,'bin')&&p.n!==m.targetBin||has(id,'near')&&!touch22(p,pos.get(m.mate))||has(id,'on')&&(!p.k||p.id!==m.mate)||has(id,'alone')&&p.a.length>1||has(id,'floor')&&p.k||has(id,'clear')&&!p.k&&p.a.length>1)return
  }
  passed++;
  let score=inward*10+move*10+(project?quality24(bins).score:span+high/(G.length*21000));
  const neat=strategy27===2?regular27(bins):0;
  if(!best||neat>best.neat||neat===best.neat&&score<best.score)best={bins,score,span,high,count:G.length,move,neat}
 }
 evaluate(base);
 let seed=87211,random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function spot(g,A,n,r,side,placed,mode){
  let l=r?g.w:g.l,w=r?g.l:g.w;
  let links=g.links.map(i=>placed.get(i)).filter(Boolean);
  if(links.some(b=>b.n!==n))return;
  let fixed=g.anchor,x=fixed?fixed.x:0;
  if(fixed&&(!!fixed.r!==r||fixed.n!==n))return;
  const back=g.flags.has('back'),left=g.flags.has('left'),right=g.flags.has('right'),door=g.flags.has('door');
  if(right)side=true;if(left)side=false;
  let edge=door?Math.max(0,...A.map(p=>p.x+p.l)):0;
  function check(x,y){
   if(x<0||x+l>L||y<0||y+w>W||back&&x||left&&y||right&&y+w!==W||door&&x+l<edge||fixed&&(x!==fixed.x||y!==fixed.y))return;
   let p={id:g.id,a:g.a,h:g.h,kg:g.kg,turn:g.turn,l,w,x,y,r,n};
   if(links.some(b=>!touch22(p,b))||A.some(q=>dx(p,q)&&dy(p,q)))return;
   if(project?!adjust24(p,g,A)&&!fixed:g.a.length>1&&!near(p,A,box(p.id)[3]).some(t=>t>0)&&!fixed)return;
   return p
  }
  if(fixed)return check(x,fixed.y);
  if(links.length){
   let q=links[0],xs=[0,q.x,q.x+q.l-l,...A.flatMap(p=>[p.x+p.l,p.x-l])],ys=[0,W-w,q.y,q.y+q.w-w,...A.flatMap(p=>[p.y+p.w,p.y-w])],opts=[];
   for(let u of new Set(xs))for(let v of [q.y-w,q.y+q.w]){let z=check(u,v);if(z)opts.push(z)}
   for(let v of new Set(ys))for(let u of [q.x-l,q.x+q.l]){let z=check(u,v);if(z)opts.push(z)}
   return opts.sort((a,b)=>a.x-b.x||(side?b.y-a.y:a.y-b.y))[0]
  }
  for(;x+l<=L;){
   let y=side?W-w:0,end=Infinity;
   for(let j=0;j<A.length;j++){
    let p=A[side?A.length-j-1:j];
    if(p.x+p.l<=x||p.x>=x+l)continue;
    end=Math.min(end,p.x+p.l);
    if(side){if(y>=p.y+p.w)break;y=Math.min(y,p.y-w)}
    else{if(y+w<=p.y)break;y=Math.max(y,p.y+p.w)}
   }
   let z=check(x,y);if(z)return z;
   if(back||end<=x)break;
   x=end
  }
 }


 function round(t){
  const bins=Array.from({length:N},()=>[]),placed=new Map(),mode=t%8;
  const order=G.map(g=>{
   let o=old.get(g.id),priority=g.anchor?0:g.flags.has('door')?7:g.flags.has('back')||g.flags.has('inward')?1:g.links.length?2:g.at!==null?3:g.flags.has('left')||g.flags.has('right')?4:5;
   let sort=[o.x,-g.h,-g.l*g.w,-Math.max(g.l,g.w),o.x,o.x,-g.h,-g.l*g.w][mode];
   if(t>=8)sort=mode===5?random():sort+(random()-.5)*(mode===2||mode===7?3500000:mode===1||mode===6?2200:5400);
   return {g,priority,sort}
  }).sort((a,b)=>a.priority-b.priority||a.sort-b.sort);
  for(let {g} of order){
   let o=old.get(g.id),ns=g.at!=null?[g.at]:[g.home,...bins.map((_,i)=>i).filter(i=>i!==g.home)];
   if(t%4===2&&g.at===null)ns.sort((a,b)=>a-b);
   if(t%4===3&&g.at===null)ns.sort((a,b)=>bins[a].length-bins[b].length);
   let success=false;
   for(let n of ns){
    let A=bins[n],opts=[],side=t<8?mode===4?o.y+o.w===W:mode===3:random()<.4;
    for(let r of g.rots){
     let p=spot(g,A,n,r,side,placed,mode);
     if(!p&&!g.flags.has('left')&&!g.flags.has('right'))p=spot(g,A,n,r,!side,placed,mode);
     if(!p)continue;
     let cost=p.x+(mode%3===0?(p.r===!!o.r?0:2000):mode%3===1?p.l*.6:-p.l*.35)+(t>=8?random()*1600:0);
     opts.push({p,cost})
    }
    if(!opts.length)continue;
    let p=opts.sort((a,b)=>a.cost-b.cost)[0].p;
    for(let id of p.a)placed.set(id,p);A.push(p);A.sort((a,b)=>a.y-b.y);success=true;break
   }
   if(!success)return
  }
  evaluate(bins)
 }
 
 // Try movements that leave the other groups in place, before repacking the order.
 for(let [id,m] of marks){
  let oldP=old.get(id),A=base[oldP.n],g=of.get(id);
  if(oldP.a.join()!==g.a.join()||A.length>170)continue;
  let rest=A.filter(p=>p.id!==oldP.id),end=Math.max(0,...rest.map(q=>q.x+q.l));
  for(let r of g.rots){
   let l=r?g.w:g.l,w=r?g.l:g.w;
   let X=new Set([oldP.x,0,end-l,...rest.flatMap(q=>[q.x+q.l,q.x-l])]),Y=new Set([oldP.y,0,W-w,...rest.flatMap(q=>[q.y+q.w,q.y-w])]);
   if(has(id,'back'))X=new Set([0]);if(has(id,'left'))Y=new Set([0]);if(has(id,'right'))Y=new Set([W-w]);
   for(let x of X)for(let y of Y){
    if(x<0||y<0||x+l>L||y+w>W)continue;
    let p={...(oldP.base||oldP),l,w,x,y,r};if(rest.some(q=>dx(p,q)&&dy(p,q)))continue;
    let bins=base.slice();bins[oldP.n]=rest.concat([p]);evaluate(bins)
   }
  }
 }


 let rounds=G.length<30?240:G.length<80?480:G.length<260?96:20;
 let began=performance.now(),last=began;
 for(let t=0;t<rounds;t++){
  round(t);attempts++;
  if(performance.now()-last>45){
   progress(attempts,passed);await new Promise(r=>setTimeout(r,0));last=performance.now();
   if(last-began>3700&&t>=15)break
  }
 }

 // Keep the exact current placement as a seed; improve tight cabinets by changing
 // insertion order, orientation and wall. Every result still goes through evaluate().
 if(N===1&&G.length<=48&&totalArea>L*W*.70&&totalArea<=L*W){
  let size=G.length,rand=n=>Math.floor(random()*n),leader=null,tries=0;
  for(let flip of [1,2,3]){
   let end=Math.max(...base[0].map(p=>p.x+p.l));
   evaluate([base[0].map(p=>({...p,x:flip&1?end-p.x-p.l:p.x,y:flip&2?W-p.y-p.w:p.y}))])
  }
  function test(genes){
   let A=layout(genes),byId=new Map(),end=0,err=0;
   for(let p of A){end=Math.max(end,p.x+p.l);byId.set(p.id,p)}
   for(let p of A){
    let f=p.flags;
    if(f.has('back'))err+=p.x;if(f.has('inward'))err+=Math.max(0,p.x-old.get(p.id).x+1);
    if(f.has('door'))err+=end-p.x-p.l;
    if(f.has('left'))err+=p.y;
    if(f.has('right'))err+=W-p.w-p.y;
    if(p.anchor)err+=Math.abs(p.x-p.anchor.x)+Math.abs(p.y-p.anchor.y)+(!!p.r===!!p.anchor.r?0:4000);
    for(let id of p.links){
     let b=byId.get(of.get(id).id);
     if(!touch22(p,b))err+=120+Math.max(0,p.x-b.x-b.l,b.x-p.x-p.l)+Math.max(0,p.y-b.y-b.w,b.y-p.y-p.w)
    }
    if(p.a.length>1&&!near(p,A,box(p.id)[3]).some(v=>v>0))err+=600
   }
   if(err===0&&end<=L)evaluate([A]);
   let score=end+err*2.3;attempts++;
   if(!leader||leader.score>score)leader={genes,score};
   return score
  }
  const priority=g=>g.flags.has('back')||g.flags.has('inward')?-1:g.flags.has('door')?1:0;
  for(let k=0;k<12;k++){
   const order=G.slice().sort((a,b)=>priority(a)-priority(b)||(k%3?old.get(a.id).x-old.get(b.id).x:b.h-a.h));
   let genes=order.map(g=>{let p=old.get(g.id);return [g,g.rots.includes(!!p.r)?!!p.r:g.rots[0],g.flags.has('right')||(!g.flags.has('left')&&p.y+p.w===W)]});
   if(k%3!==0&&leader)genes=leader.genes;
   let score=test(genes);
   for(let t=0;t<1900;t++){
    let h=genes.slice(),i=rand(size),j=rand(size),[g,r,s]=h[i],m=rand(5);
    if(!m){if(g.rots.length<2)continue;h[i]=[g,!r,s]}
    else if(m===1)h[i]=[g,r,!s];
    else if(m===2)h.splice(i,0,h.splice(j,1)[0]);
    else [h[i],h[j]]=[h[j],h[i]];
    let v=test(h);
    if(v<=score||random()<Math.exp((score-v)/(340*Math.exp(-4.5*t/1900)))){score=v;genes=h}
    if(performance.now()-last>55){progress(attempts,passed);await new Promise(r=>setTimeout(r,0));last=performance.now()}
   }
   if(best&&k>=3)break
  }
 }

 if(!best)throw Error('试了 '+attempts+' 种排法，在原有 '+N+' 柜内没有找到满足全部标注的方案。原排法已保留，请修改标注再试。');
 return {...best,attempts,passed,title:'按标注重新优化'}
}



self.onmessage=async e=>{
 try{
  ({B,permissions,project,strategy27,prefs29}=e.data);
  const start=performance.now();
  const result=e.data.finishBase?await close33(e.data.finishBase,null,progress27,start):await run30(e.data.job,progress27,()=>{},start);
  send30('done',result)
 }catch(err){send30('error',err.message)}
}
