import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:J='/output'}=process.env,L=Math.floor;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){let t=[],m,i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const r=()=>{let u=t[i++];if(u[1])return['l',+u[1]];if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){let[p,q=p]=u[3].replaceAll('$','').split(':').map(at);return['g',{a:Math.min(p[0],q[0]),b:Math.min(p[1],q[1]),c:Math.max(p[0],q[0]),d:Math.max(p[1],q[1])},p===q]}
if(u[4]){let w=u[4].toUpperCase();if(!o('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w];let a=[];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}
let e=C();return i++,e};
const U=()=>o('-')||o('+')?['n',t[i++][5],U()]:r(),Y=()=>{let a=U();for(;o('%');i++)a=['p',a];return a};
const C=b(b(b(b(b(Y,'^'),'*/'),'+-'),'&'),'=<> <= >=');return C()}
const E={};for(const c of'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' '))E[c]={e:c};
const e=v=>v&&v.e;
const f=x=>Number.isFinite(x)?x:E['#NUM!'];
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v==='number'?v:v===null?0:e(v)?v:typeof v==='boolean'?(v?1:0):(m=>m?m[2]?+m[1]/100:+m[1]:E['#VALUE!'])(NT.exec(v));
const T=v=>typeof v==='string'?v:v===null?'':e(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v==='boolean'?v:e(v)?v:v===null?false:typeof v==='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??E['#VALUE!'];
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const D=(v,w)=>v===null?(typeof w==='number'?0:typeof w==='string'?'':false):v;
const O=(a,b)=>{a=D(a,b);b=D(b,a);
let x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const K=(a,l,h)=>a.length<l||a.length>h?E['#VALUE!']:0;
const BI=(o,a,b)=>{if(o==='&'){let s=T(a),t=T(b);return e(s)?s:e(t)?t:s+t}
if(o==='='||o[0]==='<'||o[0]==='>'){if(e(a))return a;if(e(b))return b;let k=O(a,b);return o==='='?k===0:o==='<>'?k!==0:(o[0]==='<'?k<0:k>0)||o.length>1&&k===0}
let x=N(a);if(e(x))return x;let y=N(b);if(e(y))return y;
let r={'+':x+y,'-':x-y,'*':x*y}[o];if(r!==undefined)return f(r);
if(o==='/')return y===0?E['#DIV/0!']:f(x/y);
if(x===0)return y===0?E['#NUM!']:y<0?E['#DIV/0!']:0;let p=Math.pow(x,y);return Number.isNaN(p)?E['#NUM!']:f(p)};
function W(s){let C=new Map(),ord=[];
for(let line of s.split('\n')){if(!line)continue;let[r,u]=line.split('\t'),[c,q]=at(r),x={};
if(u[0]==='='){x.a=P(u.slice(1));ord.push(r)}else x.v=u[0]==="'"?u.slice(1):u==='TRUE'?true:u==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(u)?+u:u;
C.set(q*32+c,x)}
let col=(n,z)=>{if(Array.isArray(n)){for(let x of n)col(x,z);return}if(n&&typeof n==='object'&&typeof n.a==='number'){for(let r=n.b;r<=n.d;r++)for(let c=n.a;c<=n.c;c++)if(C.get(r*32+c)?.a)z.add(r*32+c)}};
let dep=new Map();for(let[k,x]of C)if(x.a){let z=new Set();col(x.a,z);dep.set(k,z)}
let circ=new Set();for(let[k,s]of dep){let z=new Set(s);for(let w of z)for(let u of dep.get(w))z.add(u);if(z.has(k))circ.add(k)}
let get=(c,r)=>{let k=r*32+c,x=C.get(k);if(!x)return null;if(!x.a)return x.v;if(circ.has(k))return E['#CIRC!'];
if(x.v===undefined)x.v=V(x.a)??0;return x.v};
let Q=n=>n[0]==='g'?n[1]:null;
let cs=(q,w=q.c)=>{let o=[];for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=w;c++)o.push(get(c,r));return o};
let Z=n=>{let v=N(V(n));return e(v)?v:Math.trunc(v)};
let ns=a=>{let o=[];for(let n of a){let q=Q(n);for(let v of q?cs(q):[V(n)]){if(q){if(e(v))return v;if(typeof v==='number')o.push(v)}else{let w=N(v);if(e(w))return w;o.push(w)}}}return o};
let lk=(v,l,t)=>{let x=-1;for(let k=0;k<l.length;k++){let y=l[k];if(y===null||e(y)||R(y)!==R(v))continue;let o=O(y,v);
if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)x=k;else break}return x};
let sd=(a,l)=>{let w=K(a,1,2);if(w)return w;let t=T(V(a[0]));if(e(t))return t;let n=a[1]?Z(a[1]):1;
if(e(n))return n;if(n<0)return E['#VALUE!'];return l?t.slice(0,n):n===0?'':t.slice(-n)};
let pt=(a,k)=>{let w=K(a,1,1);if(w)return w;let n=N(V(a[0]));if(e(n))return n;n=L(n);
if(n<61||n>2958465)return E['#NUM!'];let g=new Date((n-25569)*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]};
let H={SUM:a=>{let x=ns(a);return e(x)?x:f(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{let x=ns(a);return e(x)?x:x.length?f(x.reduce((s,v)=>s+v,0)/x.length):E['#DIV/0!']},
MIN:a=>{let x=ns(a);return e(x)?x:x.length?x.reduce((m,v)=>v<m?v:m):0},
MAX:a=>{let x=ns(a);return e(x)?x:x.length?x.reduce((m,v)=>v>m?v:m):0},
COUNT:a=>{let n=0;for(let x of a){let q=Q(x);for(let v of q?cs(q):[V(x)]){if(q){if(typeof v==='number')n++}else n+=typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!e(N(v))?1:0}}return n},
IF:a=>{let w=K(a,2,3);if(w)return w;let c=B(V(a[0]));if(e(c))return c;return c?V(a[1]):a[2]?V(a[2]):false},
VLOOKUP:a=>{let w=K(a,3,4);if(w)return w;let v=V(a[0]);if(e(v))return v;if(v===null)return E['#N/A'];
let q=Q(a[1]);if(!q)return E['#VALUE!'];let c=Z(a[2]);if(e(c))return c;let p=a[3]?B(V(a[3])):true;if(e(p))return p;
if(c<1)return E['#VALUE!'];if(c>q.c-q.a+1)return E['#REF!'];let k=lk(v,cs(q,q.a),p?1:0);
if(k<0)return E['#N/A'];return get(q.a+c-1,q.b+k)},
INDEX:a=>{let w=K(a,2,3);if(w)return w;let q=Q(a[0]);if(!q)return E['#VALUE!'];
let r=Z(a[1]);if(e(r))return r;let c=1;if(a.length===3){c=Z(a[2]);if(e(c))return c}else if(q.b===q.d&&q.c>q.a){c=r;r=1}
if(r<1||c<1)return E['#VALUE!'];if(r>q.d-q.b+1||c>q.c-q.a+1)return E['#REF!'];return get(q.a+c-1,q.b+r-1)},
MATCH:a=>{let w=K(a,2,3);if(w)return w;let v=V(a[0]);if(e(v))return v;if(v===null)return E['#N/A'];
let q=Q(a[1]);if(!q)return E['#VALUE!'];let t=a[2]?Z(a[2]):1;if(e(t))return t;t=Math.sign(t);
if(q.b!==q.d&&q.a!==q.c)return E['#N/A'];let k=lk(v,cs(q),t);return k<0?E['#N/A']:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=Q(x);for(let v of q?cs(q):[V(x)]){let t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{let w=K(a,1,1);if(w)return w;let t=T(V(a[0]));return e(t)?t:t.length},
DATE:a=>{let w=K(a,3,3);if(w)return w;let p=a.map(Z);for(let v of p)if(e(v))return v;
let[y,m,d]=p;if(y<1900||y>9999)return E['#NUM!'];let t=y*12+m-1,yy=L(t/12),s=Date.UTC(yy,t-yy*12,d)/864e5+25569;
if(s<61||s>2958465)return E['#NUM!'];return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function V(n){let k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?get(n[1].a,n[1].b):E['#VALUE!'];if(k==='m')return E['#NAME?'];
if(k==='n'){let x=V(n[2]);return n[1]==='+'?x:(x=N(x),e(x)?x:-x||0)}
if(k==='p'){let x=N(V(n[1]));return e(x)?x:x/100}
if(k==='f')return(H[n[1]]||(_=>E['#NAME?']))(n[2]);
return BI(n[1],V(n[2]),V(n[3]))}
let fm=v=>e(v)?v.e:typeof v==='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':String(v||0);
return ord.map(r=>{let[c,q]=at(r);return r+'\t'+fm(get(c,q))+'\n'}).join('')}
for(let id of readdirSync(I).sort()){let o=J+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
