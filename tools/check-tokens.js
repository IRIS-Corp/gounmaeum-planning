// 사용: 저장소 맨 위에서 `node tools/check-tokens.js` — 새 토큰 이름이 옛 이름과 같은 값인지, Semantic JSON에 원시 값이 없는지 확인
// 사용: node check-tokens.js  (옛 CSS 값과 새 이름 값이 같은지, Semantic에 원시 값이 없는지 확인)
const fs=require('fs');
const rd=f=>fs.readFileSync(f,'utf8').replace(/\/\*[\s\S]*?\*\//g,'');
const D=new Map();
const ROOT=process.env.IRIS_ROOT||require('path').resolve(__dirname,'..');
for(const f of [ROOT+'/iris-ds/iris-tokens.css',ROOT+'/iris-ds/iris-tokens.semantic.css'])
 for(const m of rd(f).matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g))D.set(m[1],m[2].trim());
const res=n=>{const v=D.get(n);if(v===undefined)throw new Error('missing '+n);return v.replace(/var\((--[a-z0-9-]+)\)/g,(_,k)=>res(k));};
const norm=v=>v.replace(/\s+/g,' ').replace(/(^|[^\d])0\./g,'$1.').toLowerCase().trim();
const J=JSON.parse(fs.readFileSync(ROOT+'/iris-ds/iris-tokens.json','utf8'));
const [At,Se,Nu]=J.collections;let fail=0,ok=0;const bad=m=>{fail++;console.log('FAIL',m)};
const aval={};for(const v of At.variables){aval[v.name]=v;
 if(norm(res(v.codeSyntax.WEB))!==norm(v.value))bad('atomic css!=json '+v.name);if(v.scopes.length)bad('atomic scope '+v.name);if(!v.hiddenFromPublishing)bad('atomic visible')}
if(!At.hidden)bad('Atomic not hidden');
for(const v of Se.variables){
 const m=/^\{(Atomic\/[^}]+)\}$/.exec(v.value);if(!m||!aval[m[1]]){bad('semantic raw/unknown '+v.name);continue}
 if(v.valuesByMode.Dark!==null)bad('dark not empty '+v.name);
 if(!/^(Foreground|Surface|Background|Line|Static)\/(Brand|Neutral|Positive|Cautionary|Negative|Accent|Disable|Inactive)\/(Primary|Secondary|Tertiary|Quaternary|Strong|Subtle|Inverse|Focus)$/.test(v.name))bad('name rule '+v.name);
 const nv=norm(res(v.codeSyntax.WEB));
 for(const old of v.replaces){if(norm(res(old))!==nv)bad(v.codeSyntax.WEB+' != '+old);else ok++;}
 if(norm(aval[m[1]].value)!==nv)bad('alias value '+v.name);
}
const css=rd(ROOT+'/iris-ds/iris-tokens.css');
for(const v of Nu.variables){if(!v.codeSyntax.WEB)continue;const raw=D.get(v.codeSyntax.WEB);const j=String(v.value);
 if(v.type==='FLOAT'?(parseFloat(raw)!==v.value):(norm(raw)!==norm(j)))bad('numeric '+v.name+' '+raw+' vs '+j);else ok++;}
console.log(fail?'FAIL '+fail:'PASS','ok-checks',ok,'atomic',At.variables.length,'semantic',Se.variables.length,'number',Nu.variables.length);
