// Usage: node scripts/add-paper.cjs record.json
// Run one importer at a time. Validate first, then atomically replace the catalog.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const Atlas = require("../docs/core.js");
const catalogPath = path.join(__dirname,"../docs/catalog.js");
function readCatalog() {
  return vm.runInNewContext(fs.readFileSync(catalogPath,"utf8") + "\nCATALOG",{}, {timeout:2000});
}
function cleanTitle(s) { return s.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu,""); }
function add(record, catalog) {
  const p = {topic:"",guide:"",tags:[],summary:"",added:new Date().toISOString().slice(0,10),...record};
  p.url=Atlas.canonical(p.url);
  const suggestion=Atlas.suggest(p.title,p.summary);
  p.category ||= suggestion.category;
  p.uses ??= suggestion.uses;
  Atlas.validate(p);
  if (!Atlas.categories.includes(p.category)) throw Error("Unknown category: "+p.category);
  const existing = catalog.find(row=>Atlas.canonical(row.url)===p.url || cleanTitle(row.title)===cleanTitle(p.title));
  if (existing) return existing;
  catalog.unshift(p);
  return null;
}
if(require.main===module) {
  const input=process.argv[2];
  if(!input) throw Error("Usage: node scripts/add-paper.cjs record.json");
  const record=JSON.parse(fs.readFileSync(input,"utf8").replace(/^\uFEFF/,""));
  const lock=catalogPath+".lock";
  const fd=fs.openSync(lock,"wx");
  const tmp=catalogPath+"."+process.pid+".tmp";
  try{
    const catalog=readCatalog(), existing=add(record,catalog);
    if(existing) console.log("Already cataloged: "+existing.title);
    else {
      fs.writeFileSync(tmp,"/* Public paper catalog. Maintained via scripts/add-paper.cjs. */\nconst CATALOG = "+JSON.stringify(catalog,null,2)+";\n",{flag:"wx"});
      fs.renameSync(tmp,catalogPath); console.log("Added: "+catalog[0].title);
    }
  }finally{fs.closeSync(fd);fs.rmSync(tmp,{force:true});fs.rmSync(lock,{force:true})}
}
module.exports={add,readCatalog};
