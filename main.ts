import{readdirSync as L,readFileSync as J,writeFileSync as W,mkdirSync as K}from'node:fs';
var m,RR;
const V={e:'#VALUE!'},D0={e:'#DIV/0!'},RF={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'};
const isErr=v=>v?.e;
const fin=x=>isFinite(x)?x:NU;
const isN=v=>typeof v==='number';
const isS=v=>typeof v==='string';
const isB=v=>typeof v==='boolean';
const R=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const constOf=s=>s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>(),%]))/y;
function parseF(s){const ts=[];let i=0;
for(let a=0;s.slice(a).trim();){TR.lastIndex=a;ts.push(TR.exec(s));a=TR.lastIndex;}
const op=v=>ts[i]?.[5]==v;
const ex=d=>{let a=d<4?ex(d+1):un();while(['<>=<=','&','+-','*/','^'][d].includes(ts[i]?.[5]))a=['b',ts[i++][5],a,d<4?ex(d+1):un()];return a;};
const prim=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1)];
if(t[3]){const[p,q=p]=t[3].replace(/\$/g,'').split(':').map(R),b={c1:p[0],r1:p[1],c2:q[0],r2:q[1]};RR.push(b);return['g',b,p===q];}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return['l',{TRUE:true,FALSE:false}[w]??NM];for(i++;!op(')');op(',')&&i++)a.push(ex(0));i++;return['c',w,a];}
const e=ex(0);return i++,e;};
const un=()=>{let a=op('-')||op('+')?['n',ts[i++][5],un()]:prim();while(op('%'))a=['b','/',a,['l',100]],i++;return a;};
return ex(0);}
const EP=-25569;
const ok=n=>n>=61&&n<=2958465;
function S(t){
const at={},fs=[];
t.trim().split('\n').forEach(l=>{const[ref,s]=l.split('\t'),[c,r]=R(ref),f=s[0]=='=';RR=[];const o={ref,c,r,g:RR,ast:f?parseF(s.slice(1)):null,v:f?undefined:constOf(s)};at[r*32+c]=o;f&&fs.push(o);});
const dep=r=>{const o=new Set();for(const q of r)for(const g of fs)if(g.c>=q.c1&&g.c<=q.c2&&g.r>=q.r1&&g.r<=q.r2)o.add(g);return o;};
const cc=new Set();
for(const f of fs){const s=new Set(),q=[f];while(q.length){const v=q.pop();if(v===f&&s.size){cc.add(f);break;}if(!s.has(v)){s.add(v);q.push(...dep(v.g));}}}
const cv=(c,r)=>{const x=at[r*32+c];return!x?null:!x.ast?x.v:cc.has(x)?CI:x.v??=(()=>{try{const e=ev(x.ast);return e===null?0:e??V;}catch(e){return e;}})();};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>v===null?0:isN(v)?v:isB(v)?+v:isErr(v)?v:(m=NT.exec(v))?+m[1]/(m[2]?100:1):V;
const ntx=n=>''+ +n.toPrecision(15);
const tt=v=>v===null?'':isS(v)?v:isErr(v)?v:isB(v)?v?'TRUE':'FALSE':ntx(v);
const tb=v=>isB(v)?v:isErr(v)?v:v===null?false:isN(v)?!!v:{TRUE:true,FALSE:false}[v.toUpperCase()]??V;
const df=v=>isN(v)?0:isS(v)?'':false;
const ord=(a,b)=>{a=a??df(b);b=b??df(a);const x=isN(a)?0:isS(a)?1:2,y=isN(b)?0:isS(b)?1:2;if(x!==y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}return a-b;};
const rc=n=>n[0]=='g'?n[1]:V;
const cf=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o;};
const nums=a=>{const o=[];for(const x of a){if(x[0]=='g'){for(const v of cf(x[1])){if(isErr(v))return v;if(isN(v))o.push(v);}}else{const v=tn(ev(x));if(isErr(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x==null||typeof x!=typeof v)continue;const o=ord(x,v);if(!t){if(!o)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const wn=a=>{const v=tn(ev(a));if(isErr(v))throw v;return Math.trunc(v);};
const ac=(a,l,h)=>a.length>=l&&a.length<=h;
const sm=x=>x.reduce((s,v)=>s+v,0);
const ag=(a,f)=>{const x=nums(a);return isErr(x)?x:f(x);};
const F={
SUM:a=>ag(a,x=>fin(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):D0),
MIN:a=>ag(a,x=>x.reduce((m,v)=>v<m?v:m,x[0]??0)),
MAX:a=>ag(a,x=>x.reduce((m,v)=>v>m?v:m,x[0]??0)),
COUNT(a){let n=0;for(const x of a){if(x[0]=='g'){for(const v of cf(x[1]))if(isN(v))n++;}else{const v=ev(x);n+=isN(v)||isB(v)||isS(v)&&NT.test(v);}}return n;},
IF(a){if(!ac(a,2,3))return V;const c=tb(ev(a[0]));return isErr(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP(a){if(!ac(a,3,4))return V;const v=ev(a[0]);if(isErr(v))return v;if(v===null)return NA;const q=rc(a[1]);if(isErr(q))return q;const c=wn(a[2]);const p=a[3]?tb(ev(a[3])):true;if(isErr(p))return p;if(c<1||c>q.c2-q.c1+1)return c<1?V:RF;const k=lk(v,cf({...q,c2:q.c1}),p?1:0);return k<0?NA:cv(q.c1+c-1,q.r1+k);},
INDEX(a){if(!ac(a,2,3))return V;const q=rc(a[0]);if(isErr(q))return q;let r=wn(a[1]);let c=1;if(a[2]){c=wn(a[2]);}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1;}if(r<1||c<1||r>q.r2-q.r1+1||c>q.c2-q.c1+1)return r<1||c<1?V:RF;return cv(q.c1+c-1,q.r1+r-1);},
MATCH(a){if(!ac(a,2,3))return V;const v=ev(a[0]);if(isErr(v))return v;if(v===null)return NA;const q=rc(a[1]);if(isErr(q))return q;let t=1;if(a[2]){t=wn(a[2]);t=Math.sign(t);}if(q.r1!=q.r2&&q.c1!=q.c2)return NA;const k=lk(v,cf(q),t);return k<0?NA:k+1;},
CONCAT(a){let s='',t;for(const x of a){for(const v of x[0]=='g'?cf(x[1]):[ev(x)]){if(isErr(t=tt(v)))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN(a){if(!ac(a,1,1))return V;const t=tt(ev(a[0]));return isErr(t)?t:t.length;},
DATE(a){if(!ac(a,3,3))return V;const[y,m,d]=a.map(wn);const o=y*12+m-1,g=o/12|0,s=Date.UTC(g,o%12,1)/864e5+d-1-EP;return y<1900||y>9999||!ok(s)?NU:s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function sd(a,l){if(!ac(a,1,2))return V;const t=tt(ev(a[0]));if(isErr(t))return t;const n=a[1]?wn(a[1]):1;return n<0?V:l?t.slice(0,n):n==0?'':t.slice(-n);}
function pt(a,k){if(!ac(a,1,1))return V;let n=tn(ev(a[0]));return isErr(n)?n:!ok(n=Math.floor(n))?NU:new Date((n+EP)*864e5).toISOString().slice(0,10).split('-').map(Number)[k];}
function ev(n){const[k,a,b,c]=n;
if(k=='l')return a;
if(k=='g')return b?cv(a.c1,a.r1):V;
if(k=='n'){const v=ev(b);if(a=='+')return v;const x=tn(v);return isErr(x)?x:-x||0;}
if(k=='c'){return F[a]?F[a](b):NM;}
const u=ev(b),w=ev(c);
if(a=='&'){if(isErr(u))return u;if(isErr(w))return w;return tt(u)+tt(w);}
if('<>=<='.includes(a)){if(isErr(u))return u;if(isErr(w))return w;const o=ord(u,w);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[a];}
const x=tn(u);if(isErr(x))return x;const y=tn(w);if(isErr(y))return y;
if(a=='/')return y==0?D0:fin(x/y);
if(a=='^'){if(!x)return y?y<0?D0:0:NU;const p=x**y;return p!=p?NU:fin(p);}
return fin({'+':x+y,'-':x-y,'*':x*y}[a]);}
return fs.map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n').join('');}
const fm=v=>isErr(v)?v.e:isB(v)?v?'TRUE':'FALSE':isS(v)?JSON.stringify(v):''+v;
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of L(I)){K(O+'/'+id,{recursive:!0});W(O+'/'+id+'/values.txt',S(J(I+'/'+id+'/workbook.txt')+''));}
