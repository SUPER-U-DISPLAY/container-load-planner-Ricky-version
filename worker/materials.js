const materials35=(()=>{
const m=k=>$(k+'35'),dlg=m('mat'),cols=['item','materials','doubt','filename'];
let state=null,id=1,picks=new Set(),imageURL='',original=null,compressed=null,ready=false,dirty=false,source='',busy=false,seq=0,abort=null;
const row=i=>project.rows[i-1],rec=i=>state?.data[state.keys[i]],head=i=>label19(i)+'#';
function status(t='',bad=false){m('status').textContent=t;m('status').style.color=bad?'#ad411a':'#186b60'}
const digest=async v=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(v)))),n=>n.toString(16).padStart(2,'0')).join('');
async function api(path,body,signal){
 const raw=body instanceof Blob;
 const r=await fetch('/api/'+path,{method:body?'POST':'GET',cache:'no-store',headers:{'X-SuperU':'35',...(body?{'Content-Type':raw?'image/jpeg':'application/json'}:{})},body:raw?body:JSON.stringify(body),signal});
 const v=await r.json().catch(()=>null);
 if(!r.ok||!v)throw Error(v?.error||'无法连接服务，请重新打开网页后重试。');
 return v
}
/*CONNECT36*/
function summary(){
 if(!state)return;
 badges36();
 if(openForm)document.querySelectorAll('#rows [data-mat35]').forEach(el=>el.textContent=caption(+el.dataset.mat35));
 if(modal22.open)m('inBox').textContent='物项与材质 · '+caption(editId22)
}
function caption(i){let r=rec(i);return r?(draft36(r)?'待确认 · ':'')+r.item+' · '+(r.materials||'材质待核')+(r.doubt?'（待核）':''):(match36(row(i).product)?'品名匹配 · '+match36(row(i).product):'识别 / 填写材质')}
function link(i){return '<button type="button" class="matLink" data-mat35="'+i+'">'+safe(caption(i))+'</button>'}
async function attach(file,sheet){
 const prev=state,ctx=state={file:file||prev?.file,sheet:sheet||prev?.sheet,keys:{},data:{},error:''};
 id=1;
 ready=false;
 ctx.task=(async()=>{
 const p=project;
 ctx.project=await digest([p.proj,p.ord,p.client]);
 await Promise.all(p.rows.map(async(r,i)=>ctx.keys[i+1]=await digest([r.label,r.d,r.product||''])));
 try{const res=await api('materials',{op:'get',project:ctx.project});snapshot36(ctx,res)}
 catch{ctx.error='未能加载云端记录，请检查网络或登录后重试。'}
 if(ctx===state)summary()
 })();
}
function list(){
 const q=m('find').value.trim().toLowerCase(),filter=m('filter').value;
 m('list').innerHTML=B.map(([i])=>{
 let r=rec(i),p=row(i);
 if(filter==='empty'&&r||filter==='review'&&!draft36(r)||filter==='saved'&&!established36(r)||![head(i),p.product,r?.item,r?.materials,r?.filename].join(' ').toLowerCase().includes(q))return '';
 return '<div class="'+(i===id?'active35':'')+'"><input type="checkbox" data-check="'+i+'" aria-label="同时填写 '+safe(head(i))+'" '+(picks.has(i)?'checked ':'')+(i===id?'disabled':'')+'><button data-select="'+i+'"><span class="'+(draft36(r)?'review36':'')+'">'+(draft36(r)?'待确认':r?'已确认':match36(p.product)?'可匹配':'')+'</span><b>'+safe(head(i))+'</b><small>'+safe(p.product||p.d.join(' × '))+'</small>'+(r?'<small>'+safe(r.materials)+'</small>':'')+'</button></div>'
 }).join('')||'<p>没有匹配的箱子</p>';
 targets()
}
function targets(){
 m('target').textContent=picks.size===1?'仅当前箱':'将同一份内容写入 '+picks.size+' 箱';
 m('save').textContent='确认保存'+(picks.size>1?' '+picks.size+' 箱':'');
 m('remove').hidden=!rec(id)||picks.size>1
}
function actions(){
 m('read').disabled=!ready||!compressed||busy;
 m('save').disabled=m('remove').disabled=busy||!state?.project;
 m('list').inert=busy;
 for(const k of ['syncTask','fetchTask','stopTask','match','photo','shot','embed','discard','similar','single','parse','tags'])m(k).inert=busy;
 for(const k of cols) m(k).disabled=busy;
}
function release(){
 seq++;abort?.abort();abort=null;
 if(imageURL)URL.revokeObjectURL(imageURL);
 imageURL='';original=null;compressed=null;
 m('preview').removeAttribute('src');m('preview').hidden=m('links').hidden=true;
 m('file').value=m('camera').value='';
 m('info').textContent='可拖入照片、施工图，或按 Ctrl+V 粘贴截图'
}
function load(i){
 release();id=i;dirty=false;picks=new Set([i]);
 const r=rec(i),p=row(i);
 m('box').textContent=head(i)+' · '+(p.product||'未提供品名');
 m('context').textContent=p.d.join(' × ')+' mm　·　箱单第 '+p.line+' 行';
 for(let k of cols)m(k).value=r?.[k]||(k==='item'?(p.product||'').slice(0,100):'');
 source=r?.source||'人工填写';m('src').textContent=r?'已保存 · '+source:'请按本箱实际内容填写，材质不改变叠放限制。';
 note36();
 m('embed').hidden=!state.file||!/\.(xlsx|xlsm)$/i.test(state.file.name);
 m('paste').value='';m('assist').open=false;
 list();actions();status(state.error,!!state.error);
 m('list').querySelector('.active35')?.scrollIntoView({block:'nearest'});
 dlg.querySelector('.mtMain').scrollTop=0
}
async function open(i){
 if(!project||!state||busy||dlg.open)return;
 stop();let ctx=state;await ctx.task;if(ctx!==state||dlg.open)return;
 if(ctx.error||ctx.batch){try{snapshot36(ctx,await api('materials',{op:'get',project:ctx.project}))}catch{ctx.error='无法刷新，请重试。'}}
 if(ctx!==state||dlg.open)return;
 m('find').value=m('filter').value='';
 dlg.showModal();load(i||id);summary();
 m('read').closest('.mtRun').hidden=true;
 try{ready=!!(await api('status')).ready}catch{ready=false}
 m('read').closest('.mtRun').hidden=!ready;m('service').textContent='点击后向 OpenAI 发送压缩副本。';
 actions()
}
const abandon=()=>!dirty||confirm('当前内容未保存，放弃本次修改？');
m('open').onclick=()=>open();
m('inBox').onclick=()=>open(editId22);
$('rows').addEventListener('click',e=>{const b=e.target.closest('[data-mat35]');if(b)open(+b.dataset.mat35)});
m('list').onclick=e=>{let i=+e.target.closest('[data-select]')?.dataset.select;if(i&&i!==id&&abandon())load(i)};
m('list').onchange=e=>{let i=+e.target.dataset.check;if(e.target.checked)picks.add(i);else picks.delete(i);targets()};
m('find').oninput=m('filter').onchange=list;
m('similar').onclick=()=>{
 let p=row(id);if(!p.product)return status('本箱未提供品名，请手动勾选。',true);
 picks=new Set(B.filter(([i])=>row(i).product===p.product&&row(i).d.join()===p.d.join()).map(([i])=>i));
 m('find').value=m('filter').value='';list();status('请核实这些箱子的实际内容一致。')
};
m('single').onclick=()=>{picks=new Set([id]);list()};
m('close').onclick=()=>{if(!busy&&abandon())dlg.close()};
dlg.oncancel=e=>{if(busy||!abandon())e.preventDefault()};
dlg.onclose=()=>{release();dirty=false;m('paste').value=''};
for(let k of cols)m(k).oninput=()=>{dirty=true;if(!original&&source!=='外部识别后确认')source='人工填写'};
for(const s of ['木工板材','玻璃','金属','石材','亚克力','软包','陶瓷','塑料']){
 let t=document.createElement('button');t.textContent='＋ '+s;t.onclick=()=>{const a=m('materials');a.value=[...new Set([...a.value.split(/[,，、；;]+/).map(x=>x.trim()).filter(Boolean),s])].join('、');a.oninput()};m('tags').append(t)
}

function timestamp(){return new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().replace(/[-:TZ.]/g,'')}
async function accept(file,kind='文件',fname=''){
 if(!file||busy)return;
 if(!/^image\/(png|jpg|jpeg|bmp|gif|webp|avif|heic|heif)$/i.test(file.type)||file.size>32*1024*1024)return status('请选择 32MB 内的普通图片。',true);
 const unnamed=!file.name||kind==='截图'&&/^(image|blob|clipboard|pasted image)\.\w+$/i.test(file.name);
 let name=fname||(unnamed?kind+'_'+label19(id)+'_'+timestamp()+'.'+file.type.split('/')[1]:file.name);
 const token=++seq;
 actions();
 let img=new Image(),url=URL.createObjectURL(file);
 try{
 img.src=url;await img.decode();
 if(token!==seq)return;
 const c=document.createElement('canvas'),ctx=c.getContext('2d',{alpha:false});
 let scale=Math.min(1,1536/Math.max(img.naturalWidth,img.naturalHeight)),blob;
 for(let k=0;k<4;k++){
  c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));
  ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);
  blob=await new Promise(res=>c.toBlob(res,'image/jpeg',.86-k*.06));if(!blob)throw Error();
  if(blob.size<=1300000)break;
  scale*=.8
 }
 if(token!==seq||busy)return;
 if(blob.size>1300000)throw Error();
 release();original=file;compressed=blob;imageURL=URL.createObjectURL(blob);
 m('preview').src=imageURL;m('preview').hidden=m('links').hidden=false;
 m('filename').value=name;dirty=true;source='人工核对图片';
 m('info').textContent=(unnamed?'自动命名 · ':kind+' · ')+name+' · 副本 '+Math.ceil(blob.size/1024)+' KB';
 m('src').textContent='待核对 · 尚未上传图片';
 status('请确认图片和箱号一致。');actions()
 }catch{if(token===seq)status('这张图片无法读取，请用 JPG 或 PNG 重试。',true)}
 finally{URL.revokeObjectURL(url)}
}
m('photo').onclick=()=>m('file').click();m('shot').onclick=()=>m('camera').click();
for(const [k,kind] of [['file','文件'],['camera','拍照']])m(k).onchange=e=>{accept(e.target.files[0],kind);e.target.value=''};
dlg.onpaste=e=>{let f=[...e.clipboardData.files].find(f=>f.type.startsWith('image/'));if(f){e.preventDefault();accept(f,'截图')}};
dlg.ondragover=e=>e.preventDefault();
dlg.ondrop=e=>{e.stopPropagation();e.preventDefault();if(e.dataTransfer.files.length!==1)return status('请每次放入一张图。',true);accept(e.dataTransfer.files[0])};
m('local').onclick=()=>{if(original)download18(original,m('filename').value.replace(/^Excel嵌图 · /,''))};
m('discard').onclick=()=>{release();m('filename').value='';source='人工填写';dirty=true;status('文件关联已移除，请核实剩余文字。');actions()};
// XLSX drawings are resolved via relationships and the selected sheet, never by picture order.
function embedded(buf,sheet,line){
 const x=XLSX.read(buf,{type:'array',bookFiles:true,bookSheets:false,sheetRows:1,cellHTML:false,cellFormula:false}).files;
 const xml=key=>{const b=x?.[key]?.content;if(!b)return null;return new DOMParser().parseFromString(typeof b==='string'?b:new TextDecoder().decode(b),'application/xml')};
 const els=(root,k)=>[...(root?.getElementsByTagNameNS('*',k)||[])],attr=(a,k)=>a?.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships',k)||a?.getAttribute('r:'+k);
 const link=(key,rid)=>{
 if(!key||!rid)return;
 const sub=key.replace(/([^/]+)$/,'_rels/$1.rels'),r=els(xml(sub),'Relationship').find(el=>el.getAttribute('Id')===rid);
 if(!r||r.getAttribute('TargetMode')==='External')return;
 const url=new URL(r.getAttribute('Target'),'https://local.invalid/'+key);
 if(url.origin==='https://local.invalid')return decodeURIComponent(url.pathname.slice(1))
 };
 const file='xl/workbook.xml',sh=link(file,attr(els(xml(file),'sheet').find(s=>s.getAttribute('name')===sheet),'id'));
 const results=[];
 for(const dr of els(xml(sh),'drawing')){
 const path=link(sh,attr(dr,'id')),doc=xml(path);
 for(let anchor of [...els(doc,'twoCellAnchor'),...els(doc,'oneCellAnchor')]){
  const start=els(els(anchor,'from')[0],'row')[0];if(!start||Number(start.textContent)+1!==line)continue;
  const pic=link(path,attr(els(anchor,'blip')[0],'embed')),bytes=x?.[pic]?.content;
  if(!bytes||!/\.(png|jpe?g|gif|bmp|webp)$/i.test(pic))continue;
  const local=pic.split('/').pop(),desc=els(anchor,'cNvPr')[0]?.getAttribute('descr')?.split(/[\\/]/).pop();
  const real=desc&&/\.(png|jpe?g|gif|bmp|webp)$/i.test(desc)?desc:'Excel嵌图 · '+local;
  results.push(new File([bytes],real,{type:'image/'+local.split('.').at(-1).toLowerCase().replace(/^jpg$/,'jpeg')}))
 }
 }
 return results
}
m('embed').onclick=async()=>{
 const stamp=seq;
 try{
 const buf=await state.file.arrayBuffer();if(seq!==stamp)return;
 const files=embedded(buf,state.sheet,row(id).line);
 if(!files.length)return status('本行未找到可读取的浮动图片，可截图粘贴。',true);
 let pos=files.length===1?1:Number(prompt('本行有多张图，请输入序号：\n'+files.map((f,i)=>(i+1)+' · '+f.name).join('\n'),'1'));
 if(files[pos-1])await accept(files[pos-1],'箱单')
 }catch{status('无法提取此图片，请截图粘贴。',true)}
};
function fill(v,via){
 if(v.item?.trim())m('item').value=v.item.slice(0,100);
 m('materials').value=(v.materials||'').slice(0,180);m('doubt').value=(v.doubt||'').slice(0,180);
 source=via;dirty=true;m('src').textContent='建议结果 · 请核对后保存';
 status(v.materials?'请核对材质和待核内容。':'材质未确定，请对照实物补充。',!v.materials)
}
m('read').onclick=async()=>{
 if(!compressed||busy||!ready)return;
 busy=true;actions();status('正在识别压缩副本…');
 abort=new AbortController();
 try{fill(await api('recognize',compressed,abort.signal),'AI 识别后确认')}
 catch(e){status(e.message,true)}finally{busy=false;actions();abort=null}
};
m('prompt').onclick=async()=>{
 const t='请根据图片，优先读图纸标注，只返回以下三行中文（字段名不变），材质用顿号分隔，不推断隐蔽基材或承重。不确定的写在待核中，空项留空。\n物项：\n材质：\n待核：';
 try{await navigator.clipboard.writeText(t);status('已复制，请在 ChatGPT 贴上提示词并附图。')}catch{prompt('请复制提示词',t)}
};
m('parse').onclick=()=>{
 let v={};for(const l of m('paste').value.split('\n')){const a=l.match(/^\s*(物项|材质|待核)[：:]\s*(.*)$/);if(a)v[{'物项':'item','材质':'materials','待核':'doubt'}[a[1]]]=a[2]}
 if(!v.item&&!v.materials)return status('请按“物项：”“材质：”分行粘贴。',true);
 fill(v,'外部识别后确认');m('assist').open=false
};

async function save(op){
 if(busy)return;
 const ids=op==='remove'?[id]:[...picks],data=Object.fromEntries(cols.map(k=>[k,m(k).value.trim()]));
 data.source=source;
 if(op==='put'&&(!data.item||!data.materials))return status('请填写物项和材质，无法判断可填写“待确认”。',true);
 if(ids.length>80)return status('请分批选择，每次最多 80 箱。',true);
 if(op==='remove'&&!confirm('删除 '+head(id)+' 的材质记录？不会删除本地文件。'))return;
 if(ids.length>1&&!confirm('确认以下 '+ids.length+' 箱的实际物项、材质及文件名一致？将覆盖其中已保存的 '+ids.filter(i=>rec(i)).length+' 条记录。\n'+ids.map(head).join('、')))return;
 const boxes=ids.map(i=>({id:state.keys[i],revision:rec(i)?.revision||''}));
 busy=true;actions();status('正在保存…');
 try{
 const result=await api('materials',{op,project:state.project,boxes,...(op==='put'?{data}:{})});
 for(const b of boxes)if(!result.conflicts.includes(b.id)){
  if(op==='remove')delete state.data[b.id];else state.data[b.id]={...data,revision:result.revision}
 }
 state.error='';summary();
 if(result.conflicts.length){
  snapshot36(state,await api('materials',{op:'get',project:state.project}));
  list();summary();status('以下箱号已在其他页面修改，未覆盖：'+ids.filter(i=>result.conflicts.includes(state.keys[i])).map(head).join('、')+'。请关闭后重新核对。',true)
 }else{
  if(m('filter').value==='review'){
    const next=B.find(([i])=>draft36(rec(i)));
    if(!next)m('filter').value='';
    load(next?.[0]||id)
  }else load(id);
  status(op==='remove'?'记录已删除。':'已保存 '+ids.length+' 箱文字记录，已释放临时图片。')
 }
 }catch(e){status(e.message+' 未确认保存，请重试。',true)}
 finally{busy=false;actions()}
}
m('save').onclick=()=>save('put');m('remove').onclick=()=>save('remove');
m('export').onclick=()=>{
 const wb=XLSX.utils.book_new(),ws=XLSX.utils.aoa_to_sheet([['项目名称',project.proj],['订单号',project.ord],['箱号','原品名','箱内物项','材质名称','待核实内容','原始文件名','信息来源'],...B.map(([i])=>[String(label19(i)),row(i).product||'',...cols.map(k=>rec(i)?.[k]||''),rec(i)?.source||'未保存'])]);
 ws['!cols']=[12,32,32,32,34,42,21].map(wch=>({wch}));
 XLSX.utils.book_append_sheet(wb,ws,'物项与材质');
 download18(new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})]),project.proj+'-逐箱材质表.xlsx')
};
return {attach,caption,link}
})();
