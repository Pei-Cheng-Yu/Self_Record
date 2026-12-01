/* Shared by the website and the import command. */
const Atlas = (() => {
  const rules = {
    "Infrastructure": /kv.?cache|serving|inference system|prefill|throughput/i,
    "Coding Agents": /program repair|unit test|code editing|coding agent|software engineering|C\+\+/i,
    "Robotics": /robot|manipulation|embodied control/i,
    "Spatial Reasoning": /spatial reasoning|localization|3d reconstruction/i,
    "Simulation": /simulator|simulation|world model/i,
    "Synthetic Data": /synthetic data|data synthesis/i,
    "Memory": /agent memory|long.term memory|episodic memory/i,
    "Multi-Agent Systems": /multi.agent|agent collaboration/i,
    "Evaluation": /benchmark|evaluation suite/i,
    "Strategy": /game theory|strategic reasoning/i,
    "LLM Agents": /agent|tool.use/i
  };
  function canonical(raw) {
    let text = String(raw || "").trim();
    text = text.replace(/^arxiv:\s*/i,"");
    if (/^\d{4}\.\d{4,5}(v\d+)?$/i.test(text)) text = "https://arxiv.org/abs/" + text;
    if (/^10\.\d{4,9}\/\S+$/i.test(text)) text = "https://doi.org/" + text;
    const u = new URL(text);
    if (!["https:", "http:"].includes(u.protocol) || u.username || u.password) throw Error("請使用公開的 http(s) 論文網址。");
    const ax = u.hostname.match(/^(?:www\.|export\.)?arxiv\.org$/i) && u.pathname.match(/^\/(?:abs|pdf|html)\/(.+?)(?:v\d+)?(?:\.pdf)?\/?$/i);
    const axDoi = /^(?:dx\.)?doi\.org$/i.test(u.hostname) && u.pathname.match(/^\/10\.48550\/arxiv\.(\d{4}\.\d{4,5})(?:v\d+)?$/i);
    if (ax || axDoi) return "https://arxiv.org/abs/" + (ax || axDoi)[1];
    if (/^(?:dx\.)?doi\.org$/i.test(u.hostname)) return "https://doi.org" + u.pathname.toLowerCase().replace(/\/$/,"");
    u.hash = ""; for (const k of [...u.searchParams.keys()]) if (/^utm_/i.test(k)) u.searchParams.delete(k);
    return u.href.replace(/\/$/,"");
  }
  function suggest(title, summary) {
    const s = title + " " + summary;
    const cat = Object.keys(rules).find(c => rules[c].test(s)) || "Uncategorized";
    const appRules = {"RAG Serving": /\bRAG\b|retrieval.augmented|KV.cache/i,"Coding Agents": /C\+\+|program repair|unit test|coding agent/i,"Game Factory": /game generation|game development/i};
    return {category:cat, uses:Object.keys(appRules).filter(k => appRules[k].test(s))};
  }
  function validate(p) {
    if (!p || typeof p.title !== "string" || !p.title.trim()) throw Error("需要論文標題。");
    canonical(p.url);
    if (!p.category || typeof p.summary !== "string") throw Error("需要 category 與 summary 欄位。");
    for (const k of ["uses","tags"]) if (!Array.isArray(p[k]) || !p[k].every(t=>typeof t==="string" && t.trim())) throw Error("請檢查 " + k);
    if (p.dive && !["question","method","evidence","check"].every(k=>typeof p.dive[k]==="string" && p.dive[k].trim())) throw Error("Deep Dive 需要四個完整欄位。");
    return p;
  }
  function filter(papers, query, category, use) {
    const tokens=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return papers.filter(p => (!category || p.category === category) && (!use || (use==="__empty" ? !p.uses.length : p.uses.includes(use))) && tokens.every(q =>
      [p.title,p.url,p.category,p.summary,p.topic,...p.uses,...p.tags].join(" ").toLowerCase().includes(q)));
  }
  return {canonical, suggest, validate, filter, categories:[...Object.keys(rules),"Uncategorized"]};
})();
if (typeof module !== "undefined") module.exports = Atlas;
