import postcss from 'postcss';
import { readFileSync } from 'node:fs';
const css = postcss.parse(readFileSync('redesign.css','utf8'));
const normalize = s => s.replaceAll('"', "'").replace(/\s+/g,' ').replace(/\s*([>,+~])\s*/g,'$1').trim();
function splitTopLevel(v, sep=','){const p=[];let d=0,s=0;for(let i=0;i<v.length;i++){if(v[i]==='(')d++;if(v[i]===')')d--;if(v[i]===sep&&d===0){p.push(v.slice(s,i).trim());s=i+1;}}p.push(v.slice(s).trim());return p;}
function specificity(sel){let simple=sel,func=0;
 for(let m;(m=/:(is|not|has|where)\(/.exec(simple));){const b=m.index+m[0].length;let e=b,d=1;for(;e<simple.length&&d;e++){if(simple[e]==='(')d++;if(simple[e]===')')d--;}
  if(m[1]!=='where')func+=Math.max(...splitTopLevel(simple.slice(b,e-1)).map(specificity));
  simple=simple.slice(0,m.index)+simple.slice(e);}
 const ids=(simple.match(/#[\w-]+/g)??[]).length;
 const classes=(simple.match(/\.[\w-]+|\[[^\]]+\]|:(?!:)[\w-]+/g)??[]).length;
 const tags=simple.replace(/#[\w-]+|\.[\w-]+|\[[^\]]+\]|::?[\w-]+/g,'').match(/[a-z][\w-]*/gi)?.length??0;
 return func+ids*10000+classes*100+tags;}
const target = new Set(['#explore-modal > .modal-sheet button','.modal-sheet button'].map(normalize));
let rows=[];
css.walkRules(rule=>{
  const matched = rule.selectors.filter(s=>target.has(normalize(s)));
  if(!matched.length) return;
  for(const it of rule.nodes){ if(it.type==='decl' && (it.prop==='background'||it.prop==='background-color'||it.prop==='color')) {
    rows.push([specificity(matched[0]), it.important?1:0, it.prop, it.value, (rule.parent.name||'root')+' '+(rule.parent.params||'').slice(0,30)]);
  }}
});
rows.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
for(const r of rows) console.log(r.join(' | '));
