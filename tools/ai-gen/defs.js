const fs=require('fs'),path=require('path'),vm=require('vm');
const dir=process.argv[2];
const R=new Proxy(function(){},{get:(t,k)=>k==='Fragment'?'F':R,apply:()=>R});
const ctx={console,React:R,ReactDOM:R,document:{addEventListener(){},createElement(){return {style:{}}},querySelector(){return null},querySelectorAll(){return []},head:{appendChild(){}},body:{}},setTimeout,clearTimeout,navigator:{}};
ctx.window=ctx; ctx.globalThis=ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir,'_core.js'),'utf8'),ctx,{filename:'_core.js'});
const IRIS=ctx.IRIS; const out={}; let cur=null;
const U = {}; // find U by capturing via queue
ctx.IRIS_QUEUE.push((I,u)=>{Object.assign(U,u)});
const uname=(fn)=>{ if(!fn) return null; for(const k of Object.keys(U)) if(U[k]===fn) return k; return typeof fn==='function'?'custom':null; };
IRIS.define=function(p,spec,render){ (out[cur]=out[cur]||[]).push({path:p,tag:spec&&spec.tag,base:spec&&spec.base,enums:spec&&spec.enums,bools:spec&&spec.bools,attrs:spec&&spec.attrs,behavior:uname(render),specKeys:spec?Object.keys(spec):[]}); };
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&f!=='_core.js').sort()){ cur=f.replace('.js',''); const src=fs.readFileSync(path.join(dir,f),'utf8'); const head=(src.match(/^\/\*![\s\S]*?\*\//)||[''])[0]; try{ vm.runInContext(src,ctx,{filename:f}); }catch(e){ (out[cur]=out[cur]||[]).push({error:String(e)}); } out[cur]=out[cur]||[]; out[cur].header=head; out[cur+'__header']=head; }
fs.writeFileSync(process.argv[3],JSON.stringify(out,null,1));
const names=Object.keys(out).filter(k=>!k.endsWith('__header'));
console.log('부품',names.length,'· define',names.reduce((a,k)=>a+out[k].length,0),'· 오류',names.filter(k=>out[k].some(d=>d.error)).join(','),'· 행동',[...new Set(names.flatMap(k=>out[k].map(d=>d.behavior)))].join(','));
