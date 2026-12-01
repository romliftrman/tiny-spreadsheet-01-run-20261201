import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const V={e:'#VALUE!'},D0={e:'#DIV/0!'},RF={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'};
const isErr=v=>v?.e!==undefined;
const fin=x=>Number.isFinite(x)?x:NU;
const R=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const constOf=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function parseWb(t){const a=[];for(const l of t.split('\n'))if(l){const[ref,s]=l.split('\t'),[c,r]=R(ref);a.push({ref,c,r,content:s});}return a;}
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function toks(s){const o=[];let a=0;while(a<s.length){if(!s.slice(a).trim())break;TR.lastIndex=a;const m=TR.exec(s);a=TR.lastIndex;o.push([...m]);}return o;}
function parseF(s){const ts=toks(s);let i=0;
const op=v=>ts[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,n()];return a;};
const prim=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replace(/\$/g,'').split(':').map(R);return['g',{c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])},p===q];}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return['l',w==='TRUE'?true:w==='FALSE'?false:NM];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['c',w,a];}
const e=cmp();i++;return e;};
const un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:prim();
const pc=()=>{let a=un();for(;op('%');a=['p',0,a])i++;return a;};
const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<><><=>=');
return cmp();}
function D(y,m,d){return Date.UTC(y,m-1,d)/864e5;}
function C(z){const d=new Date(z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()];}
const EP=D(1899,12,30);
function S(cells){
const at=new Map();
for(const cl of cells){const f=cl.content[0]==='=';at.set(cl.r*32+cl.c,{...cl,f,ast:f?parseF(cl.content.slice(1)):null,v:f?undefined:constOf(cl.content)});}
const fs=[...at.values()].filter(x=>x.f),dp=new Map();
const dep=(t,o)=>{const[k,a,b,c]=t;
if(k==='g'){for(const g of fs)if(g.c>=a.c1&&g.c<=a.c2&&g.r>=a.r1&&g.r<=a.r2)o.add(g);}
else if(k==='b'){dep(b,o);dep(c,o);}
else if(k==='n'||k==='p')dep(b,o);
else if(k==='c')for(const x of b)dep(x,o);};
for(const f of fs){const o=new Set();dep(f.ast,o);dp.set(f,[...o]);}
const cc=new Set();
for(const f of fs){const seen=new Set(),st=[f];while(st.length){const v=st.pop();if(v===f&&seen.size){cc.add(f);break;}if(seen.has(v))continue;seen.add(v);for(const w of dp.get(v))st.push(w);}}
const cv=(c,r)=>{const x=at.get(r*32+c);if(x===undefined)return null;if(!x.f)return x.v;if(cc.has(x))return CI;if(x.v===undefined)x.v=(v=>v===null?0:v===undefined?V:v)(ev(x.ast));return x.v;};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const tn=v=>typeof v==='number'?v:v===null?0:isErr(v)?v:typeof v==='boolean'?+v:(m=NT.exec(v))===null?V:m[2]==='%'?+m[1]/100:+m[1];
const ntx=n=>n===0?'0':''+ +n.toPrecision(15);
const tt=v=>typeof v==='string'?v:v===null?'':isErr(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':ntx(v);
const tb=v=>typeof v==='boolean'?v:isErr(v)?v:v===null?false:typeof v==='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:V;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const ord=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}return Math.sign(+a-+b);};
const rc=n=>n[0]==='g'?n[1]:null;
const cf=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o;};
const nums=a=>{const o=[];for(const x of a){const q=rc(x);if(q!==null){for(const v of cf(q)){if(isErr(v))return v;if(typeof v==='number')o.push(v);}}else{const v=tn(ev(x));if(isErr(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isErr(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const wn=a=>{const v=tn(ev(a));return isErr(v)?v:Math.trunc(v);};
const ac=(a,l,h)=>a.length>=l&&a.length<=h;
const rd=a=>{const x=nums(a);if(isErr(x))return x;let s=0;for(const v of x)s+=v;return[s,x.length];};
const mm=(a,f)=>{const x=nums(a);if(isErr(x))return x;let m=x.length?x[0]:0;for(const v of x)if(f(v,m))m=v;return m;};
const F={
SUM(a){const r=rd(a);return isErr(r)?r:fin(r[0]);},
AVERAGE(a){const r=rd(a);return isErr(r)?r:r[1]?fin(r[0]/r[1]):D0;},
MIN:a=>mm(a,(v,m)=>v<m),
MAX:a=>mm(a,(v,m)=>v>m),
COUNT(a){let n=0;for(const x of a){const q=rc(x);if(q!==null){for(const v of cf(q))if(typeof v==='number')n++;}else{const v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!isErr(tn(v))?1:0;}}return n;},
IF(a){if(!ac(a,2,3))return V;const c=tb(ev(a[0]));return isErr(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP(a){if(!ac(a,3,4))return V;const v=ev(a[0]);if(isErr(v))return v;if(v===null)return NA;const q=rc(a[1]);if(q===null)return V;const c=wn(a[2]);if(isErr(c))return c;const p=a.length===4?tb(ev(a[3])):true;if(isErr(p))return p;if(c<1)return V;if(c>q.c2-q.c1+1)return RF;const k=lk(v,cf({...q,c2:q.c1}),p?1:0);return k<0?NA:cv(q.c1+c-1,q.r1+k);},
INDEX(a){if(!ac(a,2,3))return V;const q=rc(a[0]);if(q===null)return V;let r=wn(a[1]);if(isErr(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(isErr(c))return c;}else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1;}if(r<1||c<1)return V;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return RF;return cv(q.c1+c-1,q.r1+r-1);},
MATCH(a){if(!ac(a,2,3))return V;const v=ev(a[0]);if(isErr(v))return v;if(v===null)return NA;const q=rc(a[1]);if(q===null)return V;let t=1;if(a.length===3){t=wn(a[2]);if(isErr(t))return t;t=Math.sign(t);}if(q.r1!==q.r2&&q.c1!==q.c2)return NA;const k=lk(v,cf(q),t);return k<0?NA:k+1;},
CONCAT(a){let s='';for(const x of a){const q=rc(x);for(const v of q!==null?cf(q):[ev(x)]){const t=tt(v);if(isErr(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN(a){if(!ac(a,1,1))return V;const t=tt(ev(a[0]));return isErr(t)?t:t.length;},
DATE(a){if(!ac(a,3,3))return V;const p=a.map(wn);for(const v of p)if(isErr(v))return v;const[y,m,d]=p,o=y*12+m-1,g=Math.floor(o/12),s=D(g,o-g*12+1,1)+d-1-EP;return y<1900||y>9999||s<61||s>2958465?NU:s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function sd(a,l){if(!ac(a,1,2))return V;const t=tt(ev(a[0]));if(isErr(t))return t;const n=a.length===2?wn(a[1]):1;return isErr(n)?n:n<0?V:l?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){if(!ac(a,1,1))return V;let n=tn(ev(a[0]));return isErr(n)?n:(n=Math.floor(n))<61||n>2958465?NU:C(n+EP)[k];}
function ev(n){const[k,a,b,c]=n;
if(k==='l')return a;
if(k==='g')return b?cv(a.c1,a.r1):V;
if(k==='n'){const v=ev(b);if(a==='+')return v;const x=tn(v);return isErr(x)?x:-x||0;}
if(k==='p'){const x=tn(ev(b));return isErr(x)?x:x/100;}
if(k==='c'){const f=F[a];return typeof f==='function'?f(b):NM;}
const u=ev(b),w=ev(c);
if(a==='&'){const s=tt(u);if(isErr(s))return s;const t=tt(w);return isErr(t)?t:s+t;}
if('=<><><=>='.includes(a)){if(isErr(u))return u;if(isErr(w))return w;const o=ord(u,w);return a==='='?o===0:a==='<>'?o!==0:a==='<'?o<0:a==='>'?o>0:a==='<='?o<=0:o>=0;}
const x=tn(u);if(isErr(x))return x;const y=tn(w);if(isErr(y))return y;
if(a==='/')return y===0?D0:fin(x/y);
if(a==='^'){if(x===0)return y===0?NU:y<0?D0:0;const p=Math.pow(x,y);return p!==p?NU:fin(p);}
return fin(a==='+'?x+y:a==='-'?x-y:x*y);}
return fs.map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n').join('');}
function fm(v){return isErr(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):''+v;}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',S(parseWb(readFileSync(I+'/'+id+'/workbook.txt','utf8'))));}
