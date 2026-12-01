import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,E=c=>({e:c}),Q=v=>typeof v?.e=='string',U=Math.trunc,$v=E('#VALUE!'),$n=E('#NUM!'),$a=E('#N/A'),$d=E('#DIV/0!'),
R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
A=s=>[s.charCodeAt(0)-64,+s.slice(1)],
N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let C,Y;
const n=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(Q(v))return v;if(typeof v=='boolean')return v?1:0;let m=N.exec(v);return m?+m[1]/(m[2]?100:1):$v},
s=v=>typeof v=='string'?v:v==null?'':Q(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':''+ +v.toPrecision(15),
b=v=>{if(typeof v=='boolean')return v;if(Q(v))return v;if(v==null)return false;if(typeof v=='number')return v!=0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??$v},
k=v=>typeof v=='number'?0:typeof v=='string'?1:2,
o=(a,b)=>{if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;let x=k(a),y=k(b);if(x!=y)return x<y?-1:1;if(x==1){let p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}let p=Number(a),q=Number(b);return p<q?-1:p>q?1:0},
z=x=>Number.isFinite(x)?x:$n,
g=(c,r)=>{let x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return E('#CIRC!');if(x.h)return x.v;x.h=1;return x.v=e(x.a)??0},
h=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o},
l=(v,a,t)=>{let f=-1;for(let j=0;j<a.length;j++){let x=a[j];if(x==null||Q(x)||k(x)!=k(v))continue;let d=o(x,v);if(t==0){if(d==0)return j}else if(t==1?d<=0:d>=0)f=j;else break}return f},
u=a=>{let o=[];for(let j of a){let q=R2(j);if(q)for(let v of h(q)){if(Q(v))return v;if(typeof v=='number')o.push(v)}else{let v=n(e(j));if(Q(v))return v;o.push(v)}}return o},
d=(a,j)=>{if(L2(a,1,2))return $v;let t=s(e(a[0]));if(Q(t))return t;let w=1;if(a.length==2){w=n(e(a[1]));if(Q(w))return w;w=U(w)}if(w<0)return $v;return j?t.slice(0,w):w==0?'':t.slice(-w)},
p=(a,j)=>{if(L2(a,1,1))return $v;let w=n(e(a[0]));if(Q(w))return w;w=Math.floor(w);if(w<61||w>2958465)return $n;let d=new Date((w-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][j]},
J=fn=>a=>{let x=u(a);return Q(x)?x:fn(x)},
R2=a=>a[0]=='G'?a[1]:null,
L2=(a,x,y)=>a.length<x||a.length>y,
K={
SUM:J(x=>{let s=0;for(let v of x)s+=v;return z(s)}),
AVERAGE:J(x=>{if(!x.length)return $d;let s=0;for(let v of x)s+=v;return z(s/x.length)}),
MIN:J(x=>{let m=x.length?x[0]:0;for(let v of x)if(v<m)m=v;return m}),
MAX:J(x=>{let m=x.length?x[0]:0;for(let v of x)if(v>m)m=v;return m}),
COUNT:a=>{let w=0;for(let x of a){let q=R2(x);if(q){for(let v of h(q))if(typeof v=='number')w++}else{let v=e(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!Q(n(v)))w++}}return w},
IF:a=>{if(L2(a,2,3))return $v;let c=b(e(a[0]));if(Q(c))return c;return c?e(a[1]):a.length==3?e(a[2]):false},
VLOOKUP:a=>{if(L2(a,3,4))return $v;let v=e(a[0]);if(Q(v))return v;if(v==null)return $a;let q=R2(a[1]);if(!q)return $v;let c=n(e(a[2]));if(Q(c))return c;c=U(c);let w=true;if(a.length==4){w=b(e(a[3]));if(Q(w))return w}if(c<1)return $v;if(c>q[2]-q[0]+1)return E('#REF!');let j=l(v,h([q[0],q[1],q[0],q[3]]),w?1:0);return j<0?$a:g(q[0]+c-1,q[1]+j)},
INDEX:a=>{if(L2(a,2,3))return $v;let q=R2(a[0]);if(!q)return $v;let r=n(e(a[1]));if(Q(r))return r;r=U(r);let c=1;if(a.length==3){c=n(e(a[2]));if(Q(c))return c;c=U(c)}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return $v;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(L2(a,2,3))return $v;let v=e(a[0]);if(Q(v))return v;if(v==null)return $a;let q=R2(a[1]);if(!q)return $v;let t=1;if(a.length==3){t=n(e(a[2]));if(Q(t))return t;t=Math.sign(U(t))}if(q[1]!=q[3]&&q[0]!=q[2])return $a;let j=l(v,h(q),t);return j<0?$a:j+1},
CONCAT:a=>{let r='';for(let j of a){let q=R2(j);for(let v of q?h(q):[e(j)]){let t=s(v);if(Q(t))return t;r+=t}}return r},
LEFT:a=>d(a,1),RIGHT:a=>d(a,0),
LEN:a=>{if(L2(a,1,1))return $v;let t=s(e(a[0]));return Q(t)?t:t.length},
DATE:a=>{if(L2(a,3,3))return $v;let p=[];for(let j of a){let x=n(e(j));if(Q(x))return x;p.push(U(x))}if(p[0]<1900||p[0]>9999)return $n;let w=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return w>=61&&w<=2958465?w:$n},
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)},
B=(w,a,b)=>{if(w=='&'){let x=s(a);if(Q(x))return x;let y=s(b);return Q(y)?y:x+y}if('+-*/^'.includes(w)){let x=n(a);if(Q(x))return x;let y=n(b);if(Q(y))return y;if(w=='+')return z(x+y);if(w=='-')return z(x-y);if(w=='*')return z(x*y);if(w=='/')return y==0?$d:z(x/y);if(x==0&&y==0)return $n;if(x==0&&y<0)return $d;return z(Math.pow(x,y))}if(Q(a))return a;if(Q(b))return b;let x=o(a,b);return w=='='?x==0:w=='<>'?x!=0:w=='<'?x<0:w=='>'?x>0:w=='<='?x<=0:x>=0},
e=j=>{let w=j[0];if(w=='L')return j[1];if(w=='G')return j[2]?g(j[1][0],j[1][1]):$v;if(w=='N')return E('#NAME?');if(w=='U'){let v=e(j[2]);if(j[1]=='+')return v;let x=n(v);return Q(x)?x:-x||0}if(w=='P'){let x=n(e(j[1]));return Q(x)?x:x/100}if(w=='F'){let f=K[j[1]];return f?f(j[2]):E('#NAME?')}return B(j[1],e(j[2]),e(j[3]))},
P=w=>{let t=[],m,i=0;R.lastIndex=0;while(R.lastIndex<w.length&&(m=R.exec(w)))t.push(m);
const q=v=>t[i]&&t[i][5]==v;
const X=(y,v)=>()=>{let a=y();while(t[i]&&v.includes(t[i][5]))a=['B',t[i++][5],a,y()];return a};
const r=()=>{let x=t[i++];if(x[1])return['L',+x[1]];if(x[2])return['L',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){let q=x[3].replaceAll('$','').split(':'),a=A(q[0]),b=q[1]?A(q[1]):a;return['G',[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],!q[1]]}if(x[4]){let w=x[4].toUpperCase();if(q('(')){i++;let a=[];if(!q(')')){a.push(c());while(q(',')){i++;a.push(c())}}i++;return['F',w,a]}if(w=='TRUE')return['L',true];if(w=='FALSE')return['L',false];return['N',w]}let v=c();i++;return v};
const y=()=>q('-')||q('+')?['U',t[i++][5],y()]:r();
const f=()=>{let a=y();while(q('%')){i++;a=['P',a]}return a};
const j=X(f,['^']),H=X(j,['*','/']),G=X(H,['+','-']),S=X(G,['&']),c=X(S,['=','<>','<','>','<=','>=']);
return c()},
m=v=>Q(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v||0),
W=w=>{C=new Map();let o=[];for(let x of w.split('\n')){if(!x)continue;let t=x.indexOf('\t'),r=x.slice(0,t),s=x.slice(t+1),a=A(r),d={a:null};if(s[0]=='='){d.a=P(s.slice(1));o.push(r)}else d.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(a[1]*32+a[0],d)}
let T=[...C.values()].filter(x=>x.a),M=new Map(),O2;
const w2=n=>{let k=n[0];if(k=='G'){let q=n[1];if(n[2]){let x=C.get(q[1]*32+q[0]);if(x&&x.a)O2.add(x)}else for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let x=C.get(r*32+c);if(x&&x.a)O2.add(x)}}else if(k=='B'){w2(n[2]);w2(n[3])}else if(k=='U')w2(n[2]);else if(k=='P')w2(n[1]);else if(k=='F')for(let a of n[2])w2(a)};
for(let f of T)M.set(f,(O2=new Set(),w2(f.a),O2))
Y=new Set();
for(let f of T){let S=new Set([f]),t=[...M.get(f)],h=false;while(t.length){let x=t.pop();if(x==f){h=true;break}if(S.has(x))continue;S.add(x);for(let y of M.get(x))t.push(y)}if(h)Y.add(f)}
let r='';for(let j of o){let a=A(j);r+=j+'\t'+m(g(a[0],a[1]))+'\n'}return r};
for(let id of f.readdirSync(I).sort()){f.mkdirSync(O+'/'+id,{recursive:!0});f.writeFileSync(O+'/'+id+'/values.txt',W(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
