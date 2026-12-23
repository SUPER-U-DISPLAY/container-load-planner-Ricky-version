const draft36=r=>r?.source==='ChatGPT 待确认';
const established36=r=>!!r&&!draft36(r);
function match36(product){
 let part=String(product||'').split(/[:：]|(?:柜|架|台|组件|桌)\s*[-－—]/).pop();
 if(/不含|无玻璃|另包|另装|除外|非|仿|纹理|纹路|效果|未定|待定|不确定|颜色|[?？]/.test(part))return '';
 const tags=part.match(/钢化玻璃|超白玻璃|夹胶玻璃|玻璃(?!钢|胶|纸|纤维)|不锈钢|亚克力|有机玻璃|铝合金|铝板|岩板|大理石(?!纹)|石英石|人造石|实木(?!纹|色)|夹板|中纤板|密度板|软包|布艺|真皮|(?:PVC|PC)板|\bMDF\b|\bPLYWOOD\b|\bACRYLIC\b|\bGLASS\b|\bSTAINLESS STEEL\b/gi)||[];
 return [...new Set(tags)].join('、').slice(0,160)
}
function snapshot36(ctx,response){
 ctx.data=response.records;ctx.batch=response.batch||'';ctx.synced=new Map(response.synced||[]);ctx.error=''
}
function badges36(){
 if(!state)return;
 let saved=0,review=0;
 for(const [i] of B){if(draft36(rec(i)))review++;else if(rec(i))saved++}
 m('open').textContent='物项与材质 · '+saved+'/'+B.length+(review?' · '+review+' 待确认':'');
 m('stats').textContent='已确认 '+saved+' 箱　待确认 '+review+' 箱　未填写 '+(B.length-saved-review)+' 箱';
 m('copyTask').hidden=m('stopTask').hidden=!state.batch;
 m('batchInfo').textContent=state.batch?'已同步 '+state.synced.size+' 箱 · 批次 '+state.batch.slice(0,8):'只同步未填写箱的文字信息，不上传图片。';
 m('syncTask').textContent=state.batch?'重新同步清单':'同步待识别清单';
 m('showDraft').textContent='待确认 '+review;
}
function note36(){
 const suggestion=match36(row(id).product),r=rec(id);
 m('match').hidden=!!r||!suggestion;
 m('match').textContent='按品名填入：'+suggestion;
 if(draft36(r)){
  source='ChatGPT 识别后确认';
  m('src').textContent='ChatGPT 草稿 · 核对物项、材质和文件名后确认保存。';
 }
 if(!r&&state.synced?.get(state.keys[id]))m('filename').value=state.synced.get(state.keys[id])
}
m('match').onclick=()=>{
 const a=m('materials'),tag=match36(row(id).product);
 if(a.value&&a.value!==tag&&!confirm('用箱单品名匹配的材质替换当前输入？'))return;
 a.value=tag;source='品名匹配后确认';dirty=true;status('请确认是本箱实际材质。')
};
let refreshing36=false;
async function refresh36(manual=false){
 if(busy||refreshing36||!state||!dlg.open)return;
 if(dirty&&(!manual||!abandon()))return;
 const ctx=state,stamp=seq;refreshing36=true;
 try{
  const result=await api('materials',{op:'get',project:ctx.project});
  if(ctx!==state||stamp!==seq||busy||!dlg.open||dirty&&!manual)return;
  const arrived=B.filter(([i])=>draft36(result.records[ctx.keys[i]])&&!draft36(rec(i))).map(([i])=>i);
  const changed=rec(id)?.revision!==result.records[ctx.keys[id]]?.revision;
  snapshot36(ctx,result);summary();
  if(manual||changed){
   const target=arrived[0]||(manual&&B.find(([i])=>draft36(rec(i)))?.[0])||id;
   m('filter').value=draft36(rec(target))?'review':'';m('find').value='';load(target)
  }else if(arrived.length)list();
  if(arrived.length)status('收到 '+arrived.length+' 箱识别草稿，请核对。');
  else if(manual)status('已读取最新记录。')
 }catch{if(manual)status('获取结果失败，请检查登录或网络。',true)}
 finally{refreshing36=false}
}
window.addEventListener('focus',()=>{if(state?.batch&&dlg.open)refresh36()});
m('fetchTask').onclick=()=>refresh36(true);
m('syncTask').onclick=async()=>{
 if(busy||!state?.project)return;
 const items=B.filter(([i])=>!rec(i)).map(([i])=>({
  id:state.keys[i],label:String(label19(i)),product:String(row(i).product||'').replace(/\s+/g,' ').trim().slice(0,220),d:row(i).d,
  filename:i===id?m('filename').value:state.synced?.get(state.keys[i])||''
 }));
 if(!items.length)return status('没有未填写的箱号。已有草稿请筛选“待确认”。');
 if(!confirm('同步 '+items.length+' 个未填写箱号的项目名、订单号、品名、尺寸和已关联文件名？不含图片。'+(state.batch?'旧批次将失效，已保存的草稿和记录保留。':'')))return;
 busy=true;actions();
 try{
  const v=await api('material-tasks',{op:'sync',project:state.project,title:[project.proj,project.ord].filter(Boolean).join(' / '),items});
  state.synced=new Map(items.map(r=>[r.id,r.filename]));state.batch=v.batch;badges36();
  status('已同步 '+v.count+' 箱。复制指令，在 ChatGPT 中选择排柜插件并附图。')
 }catch(e){status(e.message,true)}finally{busy=false;actions()}
};
m('stopTask').onclick=async()=>{
 if(busy||!state.batch||!confirm('停止此项目清单的插件访问？已写回的材质记录和草稿将保留。'))return;
 busy=true;actions();
 try{
  await api('material-tasks',{op:'stop',project:state.project,batch:state.batch});state.batch='';state.synced=new Map();badges36();status('本批次已取消同步。')
 }catch(e){status(e.message,true)}finally{busy=false;actions()}
};
m('copyTask').onclick=async()=>{
 const t='请使用 SUPER U 排柜插件读取批次 '+state.batch+' 的待识别箱号。根据我发来的图片和标注逐箱识别实际物项、材质，记录能核对的原文件名，不清楚的写入待核栏。仅对能确认箱号的图片批量回写待确认草稿，不覆盖已填记录，不改变排柜限制。列出写入成功、跳过和缺图的箱号。';
 try{await navigator.clipboard.writeText(t);status('已复制。请在 ChatGPT 中选择插件，粘贴指令并附带箱号的图片。')}catch{prompt('请复制指令',t)}
};
