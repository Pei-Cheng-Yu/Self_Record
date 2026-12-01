const root = document.querySelector("#main");
const $ = s => document.querySelector(s);
const esc = x => String(x ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const stateKey = "paper-atlas.v1";
let session;
try { session = JSON.parse(localStorage.getItem(stateKey)) || {}; } catch { session = {}; }
session.extra ||= [];
session.reading ||= {};
const choices = {q:"",cat:"",use:"",depth:"",page:0};
const perPage = 10;
const papers = () => [...session.extra,...CATALOG];
const routeFor = p => "#paper/" + encodeURIComponent(p.url);
const reading = p => session.reading[p.url] || {};
const due = p => reading(p).queued && (!reading(p).due || reading(p).due <= Date.now());
function save() {
  try { localStorage.setItem(stateKey, JSON.stringify(session)); return true; }
  catch { alert("瀏覽器無法寫入儲存空間；本次變更只保留到關閉頁面。"); return false; }
}
function update(p, patch) {
  session.reading[p.url] = {...reading(p),...patch};
  return save();
}
function opts(items, value) {
  return items.map(x => '<option value="' + esc(x) + '"' + (x===value?" selected":"") + '>' + esc(x) + '</option>').join("");
}
const tagList = ts => '<div class="chips">' + ts.map(t=>"<span>"+esc(t)+"</span>").join("") + "</div>";
function queueButton(p) {
  return '<button data-queue="' + esc(p.url) + '" aria-pressed="' + !!reading(p).queued + '">' + (reading(p).queued ? "移出複習" : "加入複習") + '</button>';
}
function card(p) {
  return '<article class="item"><div class="icon" aria-hidden="true">' + esc(p.category.slice(0,2).toUpperCase()) + '</div><div><span class="meta">' + esc(p.category) + (p.topic ? " · "+esc(p.topic) : "") + '</span><h3><a href="' + esc(routeFor(p)) + '">' + esc(p.title) + '</a></h3><p>' + esc(p.summary || "摘要待補，可從原文開始閱讀。") + '</p></div>' + queueButton(p) + '</article>';
}
function results() {
  const hits = Atlas.filter(papers(),choices.q,choices.cat,choices.use).filter(p=>!choices.depth || (choices.depth==="dive" ? p.dive : p.guide));
  const last = Math.max(0,Math.ceil(hits.length/perPage)-1);
  choices.page = Math.min(last,choices.page);
  $("#count").textContent = hits.length + " 篇";
  $("#results").innerHTML = hits.length ? hits.slice(choices.page*perPage,(choices.page+1)*perPage).map(card).join("") :
    '<div class="empty">找不到符合條件的論文。<button id="clear">清除搜尋與篩選</button></div>';
  $("#pages").innerHTML = hits.length > perPage ? '<button id="prev">上一頁</button><span>' + (choices.page+1) + " / " + (last+1) + '</span><button id="next">下一頁</button>' : "";
  if ($("#prev")) { $("#prev").disabled = choices.page===0; $("#next").disabled = choices.page===last; }
}
function library() {
  const all = papers(), cats = [...new Set(all.map(p=>p.category))].sort(), uses = [...new Set(all.flatMap(p=>p.uses))].sort();
  const spines = [["CacheBlend","CacheBlend:"],["CITYWALK","CITYWALK:"],["ASPIRE","ASPIRE:"],["ThunderAgent","ThunderAgent:"]];
  const books = spines.map(([label,prefix])=>{const p=all.find(x=>x.title.startsWith(prefix));return p?'<a class="spine" href="'+esc(routeFor(p))+'">'+label+'</a>':""}).join("");
  root.innerHTML = '<section class="hero"><div><p class="eyebrow">PAPER ATLAS / RESEARCH LIBRARY</p><h1>論文圖書庫</h1><p>從研究問題找到論文，把值得再讀的一篇留在書架。</p></div><div class="shelf" aria-label="精選論文">'+books+'</div></section><div class="sectionhead"><h2>館藏目錄</h2><span class="count" id="count" aria-live="polite"></span></div><div class="controls"><label>搜尋館藏<input id="query" type="search" placeholder="搜尋標題、arXiv ID、關鍵字…" value="'+esc(choices.q)+'"></label><label>研究分類<select id="cat"><option value="">全部分類</option>'+opts(cats,choices.cat)+'</select></label><label>應用方向<select id="use"><option value="">全部應用</option>'+opts(uses,choices.use)+'<option value="__empty" '+(choices.use==="__empty"?"selected":"")+'>尚未標註</option></select></label><label>精讀資源<select id="depth"><option value="">全部館藏</option><option value="dive" '+(choices.depth==="dive"?"selected":"")+'>中文精讀卡</option><option value="guide" '+(choices.depth==="guide"?"selected":"")+'>有閱讀指引</option></select></label></div><div class="list" id="results"></div><div class="pages" id="pages"></div>';
  $("#query").oninput = e=>{ choices.q=e.target.value; choices.page=0; results(); };
  for (const key of ["cat","use","depth"]) $("#"+key).onchange=e=>{choices[key]=e.target.value;choices.page=0;results()};
  results();
}
function detail(p) {
  const s=reading(p), d=p.dive;
  const guide=p.guide || "從摘要辨認研究問題，接著對照方法圖、主要實驗與限制。";
  const more=d ? [["研究問題",d.question],["方法",d.method],["證據",d.evidence],["帶著這題回原文",d.check]] :
    [["從哪裡開始",guide],["精讀時記下","作者改動了哪個環節？實驗比較了哪些 baseline？找出一個會改變結論的條件。"]];
  root.innerHTML='<div class="detail"><a class="back" href="#library">返回館藏</a><p class="meta">'+esc(p.category)+'</p><h1>'+esc(p.title)+'</h1>'+tagList([...p.uses,...p.tags].filter((v,i,a)=>a.indexOf(v)===i))+'<div class="actions"><a class="primary" target="_blank" rel="noopener noreferrer" href="'+esc(p.url)+'">閱讀原文</a>'+queueButton(p)+'</div><div class="block"><h2>快速理解</h2><p>'+esc(p.summary||"摘要尚待補齊，請先閱讀原文。")+'</p></div><section class="block"><h2>Deep Dive · 精讀</h2>'+more.map(([h,t])=>'<h3>'+esc(h)+'</h3><p>'+esc(t)+'</p>').join("")+'<label for="note">我的精讀筆記</label><textarea id="note" placeholder="哪個實驗最有說服力？這個方法能用在哪裡？">'+esc(s.note||"")+'</textarea><div class="actions"><button id="save-note">儲存筆記</button><span class="status" role="status" id="saved"></span></div><p class="hint">筆記與複習進度保存在此瀏覽器。</p></section></div>';
  $("#save-note").onclick=()=>{const ok=update(p,{note:$("#note").value});$("#saved").textContent=ok?"已儲存":"本次工作階段已保留";};
}
let reviewId="";
function review() {
  const queued=papers().filter(p=>reading(p).queued), ready=queued.filter(due);
  const p=ready.find(x=>x.url===reviewId)||ready[0];
  root.innerHTML='<div class="detail"><p class="eyebrow">READING ROOM</p><h1>複習書架</h1><p>書架共 '+queued.length+' 篇，現在可以複習 '+ready.length+' 篇。</p><div id="flash"></div><h2>已加入的論文</h2><div class="list">'+(queued.length?queued.map(x=>'<article class="item"><span class="icon">R</span><div><a href="'+esc(routeFor(x))+'">'+esc(x.title)+'</a><p>'+ (due(x)?"可以複習":"下次複習："+new Date(reading(x).due).toLocaleDateString("zh-TW"))+'</p></div>'+queueButton(x)+'</article>').join(""):'<div class="empty">在館藏中按「加入複習」，就能在這裡用回想卡練習。 <a href="#library">挑一篇論文</a></div>')+'</div></div>';
  if (!p) return;
  reviewId=p.url;
  $("#flash").innerHTML='<section class="block"><p class="meta">'+esc(p.category)+'</p><h2>'+esc(p.title)+'</h2><p>'+esc(p.dive?.question||"先用一句話回想：這篇論文處理什麼問題，採用什麼方法？")+'</p><button id="reveal">對照答案</button><div id="answer" hidden><p class="letter">'+esc(p.dive?.method||p.summary||"目前沒有摘要，請打開原文核對。")+'</p><a href="'+esc(routeFor(p))+'">查看精讀筆記</a><div class="actions"><button id="again">再練一次</button><button id="done" class="primary">記住了 · 3 天後複習</button></div></div></section>';
  $("#reveal").onclick=()=>{$("#answer").hidden=false;$("#reveal").hidden=true};
  $("#again").onclick=()=>{const i=ready.indexOf(p);reviewId=ready[(i+1)%ready.length].url;review()};
  $("#done").onclick=()=>{update(p,{due:Date.now()+3*86400000});reviewId="";review()};
}
function intake() {
  root.innerHTML='<div class="detail"><p class="eyebrow">ACCESSIONS</p><h1>收錄論文</h1><p>貼上 arXiv ID 或 DOI 取得書目。也可以貼其他原文網址，直接填入標題與摘要。</p><form class="block" id="form"><label>論文網址、arXiv ID 或 DOI<input required id="url" placeholder="例如 2405.16444"></label><button type="button" id="lookup">取得書目並建議分類</button><p id="lookup-state" role="status"></p><label>標題<input required id="title"></label><label>摘要或一句話筆記<textarea id="summary"></textarea></label><button type="button" id="suggest">依標題與摘要重新分類</button><label>研究分類<select id="category">'+opts(Atlas.categories,"Uncategorized")+'</select></label><label>應用方向（以逗號分隔）<input id="uses" placeholder="例如 Coding Agents, RAG Serving"></label><div class="actions"><button class="primary">加入本機館藏</button></div><p class="hint">新增紀錄保存在此瀏覽器。要加入專案共用館藏，請將論文交給 AI 並指定依 AGENTS.md 收錄。</p></form></div>';
  const form=$("#form"), msg=$("#lookup-state");
  function suggest(){const s=Atlas.suggest($("#title").value,$("#summary").value);$("#category").value=s.category;$("#uses").value=s.uses.join(", ")}
  $("#suggest").onclick=suggest;
  const duplicate = url=>papers().find(p=>Atlas.canonical(p.url)===url);
  function existing(p){msg.innerHTML='這篇已經收錄。 <a href="'+esc(routeFor(p))+'">開啟館藏紀錄</a>'}
  $("#lookup").onclick=async()=>{
    let url;try{url=Atlas.canonical($("#url").value)}catch{msg.textContent="請輸入有效連結、DOI 或 arXiv ID。";return}
    const old=duplicate(url);if(old){existing(old);return}
    const ax=url.startsWith("https://arxiv.org/abs/"), doi=url.startsWith("https://doi.org/");
    if(!ax&&!doi){msg.textContent="可手動填入標題與摘要，再按重新分類。";return}
    const btn=$("#lookup");btn.disabled=true;msg.textContent="正在查詢公開書目…";
    const ctrl=new AbortController(), timer=setTimeout(()=>ctrl.abort(),9000);
    try{
      const key=ax?"10.48550/arxiv."+url.split("/abs/")[1]:url.slice(16);
      const endpoint=ax?"https://api.datacite.org/dois/":"https://api.crossref.org/works/";
      const res=await fetch(endpoint+key,{signal:ctrl.signal});if(!res.ok)throw Error();
      const obj=await res.json(), meta=ax?obj.data.attributes:obj.message;
      const title=ax?meta.titles[0]?.title:meta.title[0];
      const abstract=ax?meta.descriptions?.find(x=>x.descriptionType==="Abstract")?.description:meta.abstract;
      if(!title)throw Error();
      if(!form.isConnected||Atlas.canonical($("#url").value)!==url)return;
      $("#title").value=title.replace(/<[^>]+>/g,"");$("#summary").value=(abstract||"").replace(/<[^>]+>/g," ");
      suggest();msg.textContent="已帶入書目與建議分類，可修改後收錄。";
    }catch{if(form.isConnected)msg.textContent="書目服務未回傳資料。可填入標題與摘要後繼續收錄。"}
    finally{clearTimeout(timer);btn.disabled=false}
  };
  form.onsubmit=e=>{e.preventDefault();try{
    const url=Atlas.canonical($("#url").value), old=duplicate(url);
    if(old){existing(old);return}
    const p=Atlas.validate({url,title:$("#title").value.trim(),category:$("#category").value,uses:[...new Set($("#uses").value.split(/[,，]/).map(s=>s.trim()).filter(Boolean))],tags:[],summary:$("#summary").value.trim(),guide:"",topic:"",added:new Date().toISOString().slice(0,10)});
    session.extra.unshift(p);save();location.hash=routeFor(p);
  }catch(err){msg.textContent=err.message}};
}
function route() {
  const h=location.hash;
  if(h.startsWith("#paper/")){
    let p;try{p=papers().find(x=>x.url===decodeURIComponent(h.slice(7)))}catch{}
    if(p) detail(p);else root.innerHTML='<p>找不到這篇論文。<a href="#library">返回館藏</a></p>';
  }else if(h==="#review") review();else if(h==="#add") intake();else library();
  document.title=(root.querySelector("h1")?.textContent||"館藏")+" · Paper Atlas";
  window.scrollTo(0,0);root.focus({preventScroll:true});
}
root.onclick=e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.queue){const p=papers().find(x=>x.url===b.dataset.queue);
    update(p,{queued:!reading(p).queued,due:0});
    if(location.hash==="#review"){review();return}
    b.setAttribute("aria-pressed",String(!!reading(p).queued));b.textContent=reading(p).queued?"移出複習":"加入複習";return}
  if(b.id==="clear"){Object.assign(choices,{page:0,q:"",cat:"",use:"",depth:""});library()}
  if(b.id==="prev"||b.id==="next"){choices.page+=b.id==="next"?1:-1;results();$("#count").scrollIntoView({block:"center"})}
};
window.addEventListener("hashchange",route);
route();
