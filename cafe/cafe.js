const cafepieBean = (p,ang,s = 1) => { const ca = Math.cos(ang), sa = Math.sin(ang), rot = q => [p[0]+(q[0]-p[0])*ca-(q[1]-p[1])*sa, p[1]+(q[0]-p[0])*sa+(q[1]-p[1])*ca];
  const e = r0.el(p[0],p[1],3.7*s,2.4*s,16).map(rot);
  r0.sol(e,'#5d3a28'); r0.ln(e,mixC('#5d3a28','#fbfbfb',.3),.65);
  r0.ln(bend([p[0]-3*s,p[1]-1.1*s],[p[0],p[1]+.5*s],[p[0]+3*s,p[1]],5).map(rot),mixC('#5d3a28','#f8f3ea',.5),.7); };

card({id:'cafepie',sec:'chart',name:'Pie chart',of:'where the £3.50 for a flat white goes',
note:'The price of one flat white, cut five ways, each slice to its true share. Touch one.',
draw(){
  const D = [['beans',.6,'#7a4a30'],['milk',.4,'#e3cb9d'],['rent',.8,'#cfa75c'],['wages',1.15,'#96674a'],['the café keeps',.55,'#2f7d6e']];
  const tot = 3.5, txt = v => v >= 1 ? '£'+v.toFixed(2) : Math.round(v*100)+'p';
  OX = 262; OY = 196; const R = 112, H = 22, GAP = 3.2, rad = d => d*Math.PI/180; let a = -37;
  const pie = D.map(([n,v,c]) => { const b = a+v/tot*360, m = (a+b)/2, it = {n,v,c,pc:Math.round(v/tot*100),a0:a,a1:b,m,ox:GAP*Math.cos(rad(m)),oy:GAP*Math.sin(rad(m))}; a = b; return it; });
  const ring = (r,z,n = 64) => Array.from({length:n},(_,i) => P(r*Math.cos(i/n*2*Math.PI),r*Math.sin(i/n*2*Math.PI),z));
  const pr = R+30; out.push(`<path d="${pathOf(ring(pr,-6))}Z" fill="#92949d" opacity=".16" transform="translate(-7 9)"/>`);
  wash(ring(pr,-9),'#cec9c1',{dx:0,dy:0}); wash(ring(pr,-5),'#f2efe7',{dx:0,dy:0}); lid(ring(pr,-5),1.15); rim(ring(pr-17,-5),.7,'#bcb5a8'); rim(ring(pr-4,-5),.5,'#dfdad0');
  const CRUST = '#d9b982', WALL = '#d3ab72', BASE = '#c6a36a';
  const slice = s => { const A = (u,rr,z) => { const t = rad(u); return P(s.ox+rr*Math.cos(t),s.oy+rr*Math.sin(t),z); }, n = Math.max(6,Math.round((s.a1-s.a0)/5)), us = Array.from({length:n+1},(_,i) => s.a0+(s.a1-s.a0)*i/n), C = z => P(s.ox,s.oy,z);
    for (const u of [s.a0,s.a1]){ const q = (z0,z1) => [C(z0),A(u,R,z0),A(u,R,z1),C(z1)];
      flat(q(0,4),BASE); flat(q(4,H),s.c); rim(q(0,H),.6,mixC(s.c,TONE,.5));
      r0.ln([A(u,R*.3,4),A(u,R*.85,4)],mixC(BASE,TONE,.35),.6,.8); }
    const fr = us.filter(u => Math.cos(rad(u))+Math.sin(rad(u)) > -.05);
    if (fr.length > 1){ const lo = fr.map(u => A(u,R,0)), hi = fr.map(u => A(u,R,H)); flat([...lo,...[...hi].reverse()],WALL);
      flat([...fr.map(u => A(u,R,H*.55)),...[...hi].reverse()],mixC(WALL,'#faf2e1',.18));
      rule(fr.map(u => [A(u,R,2),A(u,R,H-2)]),mixC(WALL,TONE,.3),.55,.55); line(lo,{w:1,over:0}); }
    const arc = us.map(u => A(u,R,H)); flat([C(H),...arc],s.c);
    const inn = us.map(u => A(u,R*.86,H)); flat([...arc,...[...inn].reverse()],CRUST); rim(inn,.6,mixC(CRUST,TONE,.35));
    for (let d = Math.ceil(s.a0/7)*7+3.5; d < s.a1-1; d += 7) rule([[A(d,R*.88,H),A(d,R*.985,H)]],mixC(CRUST,TONE,.45),.75,.8);
    lid([C(H),...arc],1.15);
    const pc = A(s.m,R*.45,H);
    if (s.n === 'beans'){ cafepieBean([pc[0]-4,pc[1]-2],.5,1); cafepieBean([pc[0]+5,pc[1]+3],-.4,.85); }
    if (s.n === 'milk'){ r0.ln(Array.from({length:34},(_,i) => { const t = i/33*2.6*2*Math.PI, r = 1.4+i/33*9; return [pc[0]+r*Math.cos(t),pc[1]+r*.8*Math.sin(t)]; }),mixC(s.c,TONE,.55),1.6,.95); }
    if (s.n === 'rent'){ const K = r0.frame(pc,-.35), kc = K(-10,0), col = mixC(s.c,TONE,.5);
      r0.ln(r0.el(kc[0],kc[1],4.2,4.2,18),col,1.7); r0.ln([K(-5,0),K(10,0)],col,2.2); r0.ln([K(10,0),K(10,5)],col,1.9); r0.ln([K(7,0),K(7,4)],col,1.9); }
    if (s.n === 'wages'){ for (const [q2,r2] of [[[pc[0]-3,pc[1]-2],1],[[pc[0]+5,pc[1]+2],.85]]){ const e = r0.el(q2[0],q2[1],3.6*r2,2.2*r2,16);
      r0.sol(e,'#e9d3a0'); r0.ln(e,'#a67c42',.7); r0.dot(q2[0]-1.2,q2[1]-.8,.8,'#fbf6ea',.9); } }
    if (s.n === 'the café keeps'){ r0.ln([[pc[0]-1,pc[1]+5],[pc[0]+2,pc[1]-6]],'#5a9e8d',1.2);
      leaf([pc[0],pc[1]+4],-2.2,14,4.6,'#6fa893'); leaf([pc[0]+1.5,pc[1]+4],-.7,12,4,'#7db3a0'); } };
  const order = [...pie].sort((p,q) => Math.sin(rad(p.m+45))-Math.sin(rad(q.m+45)));
  for (const s of order) PT(`${s.n}: ${txt(s.v)}, ${s.pc}% of the price`,() => slice(s),{lift:[Math.round(Math.cos(rad(s.m))-Math.sin(rad(s.m)))*7,Math.round((Math.cos(rad(s.m))+Math.sin(rad(s.m)))*5)-14]});
  const L = [['wages',14,92,true],['rent',14,211,true],['the café keeps',506,88,false],['beans',506,226,false],['milk',506,270,false]];
  for (const [n,tx,ty,left] of L){ const s = pie.find(q => q.n === n), ma = n === 'milk' ? 32 : s.m, p = P(s.ox+R*.9*Math.cos(rad(ma)),s.oy+R*.9*Math.sin(rad(ma)),H), w = n.length*11.6;
    lead([left ? tx+w+8 : tx-w-8,ty-6],p,left ? -1 : 1);
    TX(tx,ty,n,{cap:true,size:15.5,anchor:left ? 'start' : 'end'}); TX(tx,ty+18,`${txt(s.v)}, ${s.pc}%`,{size:14.5,col:LN,anchor:left ? 'start' : 'end'}); }
  PT('a fork laid ready, and two beans that rolled off the tart',() => { const F = r0.frame([300,324],0), fork = [F(-74,-4),F(-8,-3),F(0,-2.6),F(10,-9),F(14,-9.5),F(42,-9.2),F(42,-6.6),F(16,-6.2),F(16,-3.4),F(42,-3.2),F(42,-.8),F(16,-.6),F(16,1.6),F(42,1.8),F(42,4.2),F(16,4.4),F(16,6.6),F(42,6.8),F(42,9.4),F(14,9.6),F(10,9),F(0,2.6),F(-8,3),F(-74,4.6),F(-78,0)];
    r0.sol(fork.map(([q1,q2]) => [q1-3,q2+5]),'#5e5f6b',.12); r0.part(fork,'#e0d5bd',.9); r0.ln([F(-66,-1.2),F(-14,-1.2)],'#fbfbfb',1.2,.8);
    for (const [px,py,s2] of [[360,332,1.4],[377,322,1.2]]) r0.sol(r0.el(px-1.5,py+2,3.7*s2,1.4,12),'#5e5f6b',.15);
    cafepieBean([360,332],.3,1.4); cafepieBean([377,322],-.5,1.2); });
}});

const cafebarSol = (pts,col,op = 1) => out.push(`<path d="${pathOf(pts)}Z" fill="${col}"${op < 1 ? ` opacity="${op}"` : ''}/>`);

card({id:'cafebar',sec:'chart',name:'Bar chart',of:'cups sold, hour by hour on Saturday',
note:'One cup is ten sold, counted up from the counter. The 8am rush beats them all.',
draw(){
  const I = '#5e5f6b';
  const D = [['7am',50,0],['8am',110,1],['9am',90,0],['10am',60,0],['11am',40,0],['noon',50,0]];
  const B = 332, ch = 20, Y = v => B-v/10*ch, cx = i => 118+i*68, ft = B+34;
  const wall = [[20,18],[500,18],[500,B],[20,B]]; cafebarSol(wall,'#f0e7d8');
  for (let x = 20; x < 500; x += 28) cafebarSol([[x,18],[Math.min(x+14,500),18],[Math.min(x+14,500),B],[x,B]],'#e9dcc6',.5);
  flat([[20,316],[500,316],[500,B],[20,B]],'#dfcba4'); rim(wall,.9,'#c9bda6'); rim([[20,316],[500,316],[500,B],[20,B]],.7,'#c9bda6');
  [50,100].forEach(v => { rule([[[66,Y(v)],[496,Y(v)]]],'#c0b5a3',.8,.9); TX(58,Y(v)+5,v,{anchor:'end',size:14.5,col:'#5e5f6b'}); });
  flat(rrect(22,33,78,19,3),'#f6efdd'); rim(rrect(22,33,78,19,3),.7,'#c9bda6');
  TX(28,46,'cups sold',{size:14,col:'#5e5f6b'});
  r0.defs(r0.rg('cafebarG',[[0,'#ecd9b3',.32],[1,'#ecd9b3',0]])); out.push(`<ellipse cx="424" cy="62" rx="52" ry="33" fill="url(#cafebarG)"/>`);
  r0.ln([[424,18],[424,34]],'#95928e',1); const sd = [[413,34],[435,34],[444,48],[404,48]]; flat(sd,'#bf8a5f'); rim(sd,.9,I); cafebarSol(r0.arc(424,48,8,4,0,180,10),'#f2e6cb'); r0.ln([[416,37],[410,46]],'#d9a983',1.2,.8);
  const top = [[14,B],[506,B],[506,ft],[14,ft]], front = [[14,ft],[506,ft],[506,400],[14,400]];
  wash(top,'#d6c4a2',{dx:0,dy:0}); rule([[[24,B+12],[180,B+12]],[[260,B+22],[470,B+22]],[[60,B+27],[140,B+27]]],'#c4b08b',.6,.7);
  flat(front,'#b4a07c'); rule([[[14,ft+3],[506,ft+3]]],'#cbb893',.8,.8); rim(front,1.1,I); lid(top,1.1); cafebarSol([[16,400],[504,400],[504,404],[16,404]],I,.1);
  TX(58,B+5,'0',{anchor:'end',size:14.5,col:'#5e5f6b'});
  const cup = (X,y,main,lidc,sleeve,mark) => {
    cafebarSol([[X+13,y+4],[X+16,y+5.5],[X+13,y+20],[X+10,y+20]],shadeOf(main));
    const body = [[X-13,y+4],[X+13,y+4],[X+10,y+20],[X-10,y+20]]; flat(body,main);
    cafebarSol([[X+14,y],[X+16,y+1.5],[X+16,y+5.5],[X+14,y+4]],shadeOf(lidc));
    const lidr = [[X-14,y],[X+14,y],[X+14,y+4],[X-14,y+4]]; flat(lidr,lidc); flat(rrect(X-4,y-2.5,8,3,1.5),lidc);
    const sl = [[X-12,y+9],[X+12,y+9],[X+10.7,y+16],[X-10.7,y+16]]; flat(sl,sleeve); rim(sl,.6,mixC(sleeve,TONE,.4));
    r0.sol(r0.el(X,y+12.5,2.5,1.6,10),mark); r0.ln([[X-1.6,y+12.5],[X+1.6,y+12.5]],mixC(mark,'#f8f3ea',.55),.55);
    rim(body,1.05,I); rim(lidr,1.05,I); r0.ln([[X-10.5,y+6],[X-11.5,y+18]],'#fbfbfb',1.1,.5); };
  D.forEach(([h,v,acc],i) => { const X = cx(i);
    PT(`${h}: ${v} cups sold`,() => { r0.shadow(X+8,B+3,24,3.2,.15);
      for (let j = 0; j < v/10; j++) cup(X,B-(j+1)*ch,acc ? '#2f7d6e' : '#f2ead8',acc ? '#28695c' : '#e8dcc4',acc ? '#f2ead8' : '#c8a06a','#5d3a28');
      TX(X+3,B-v/10*ch-10,v,{anchor:'middle',size:19,cls:'ser',col:acc ? '#2f7d6e' : INK});
      const tag = [[X-26,ft+8],[X+26,ft+8],[X+26,ft+28],[X-26,ft+28]]; flat(tag,'#efe6d2');
      cafebarSol([[X-26,ft+8],[X+26,ft+8],[X+26,ft+12],[X-26,ft+12]],mixC('#efe6d2','#fbfbfb',.4)); rim(tag,.9,I);
      TX(X,ft+23,h,{anchor:'middle',size:13.5,col:'#6b5b45'}); },{lift:[0,-4]}); });
  PT('three beans spilled by the 7am rush. Not counted.',() => { for (const [px,py,s2] of [[150,352,1.35],[164,343,1.1],[138,359,1.25]]) r0.sol(r0.el(px+1.5,py+2,3.7*s2,1.4,12),'#5e5f6b',.15);
    cafepieBean([150,352],.4,1.35); cafepieBean([164,343],-.5,1.1); cafepieBean([138,359],.9,1.25); });
  PT('a sugar sachet, for the 11am regulars',() => { const sa = rrect(347,347,19,11,2); r0.shadow(357,360,11,2.2,.12);
    flat(sa,'#f4eee2'); rule([[[349,349],[349,356]],[[364,349],[364,356]],[[356,348],[359,357]]],'#c9bda0',.75,.9); rim(sa,.85,I); });
}});

card({id:'cafewaf',sec:'chart',name:'Waffle chart',of:'what 100 Saturday customers ordered',
note:'One bean is one customer, counted on the waffle. The green beans are the ones who stayed for cake.',
draw(){
  OX = 246; OY = 212; const S = 19, N = 10, W = S*N, H = 12, Z0 = -5, d = 4.4, g = 2.5, Q = (u,v,z = H) => P(u-W/2,v-W/2,z), sq = (a,b,c,e,z = H) => [Q(a,b,z),Q(c,b,z),Q(c,e,z),Q(a,e,z)];
  const ring = (r,z,n = 64) => Array.from({length:n},(_,i) => P(r*Math.cos(i/n*2*Math.PI),r*Math.sin(i/n*2*Math.PI),z));
  const TOP = '#e2c692', LIT = '#c8a261', DIM = '#bc9659', FLOOR = '#f1e2c3', WL = '#dec596', WD = '#c6a873', EDGE = '#ab8855';
  PT('a plain white plate',() => { out.push(`<path d="${pathOf(ring(150,-6))}Z" fill="#92949d" opacity=".16" transform="translate(-8 10)"/>`);
    wash(ring(150,-10),'#cec9c1',{dx:0,dy:0}); wash(ring(150,-6),'#f2efe7',{dx:0,dy:0}); lid(ring(150,-6),1.15); rim(ring(131,-6),.7,'#bcb5a8'); rim(ring(146,-6),.5,'#dfdad0');
    out.push(`<path d="${pathOf(sq(0,0,W,W,Z0))}Z" fill="#8e7f6c" opacity=".18" transform="translate(-7 8)"/>`); });
  PT('the waffle: ten by ten pockets, one bean each',() => {
    const fR = [Q(W,0,Z0),Q(W,W,Z0),Q(W,W,H),Q(W,0,H)], fL = [Q(0,W,Z0),Q(W,W,Z0),Q(W,W,H),Q(0,W,H)]; flat(fR,LIT); flat(fL,DIM);
    r2sol([Q(W,0,Z0),Q(W,W,Z0),Q(W,W,Z0+4),Q(W,0,Z0+4)],DIM,.45); r2sol([Q(0,W,Z0),Q(W,W,Z0),Q(W,W,Z0+4),Q(0,W,Z0+4)],'#b48847',.3);
    rule(Array.from({length:N-1},(_,i) => [Q(W,(i+1)*S,Z0+2),Q(W,(i+1)*S,H-1)]),mixC(LIT,TONE,.35),.6,.7); rule(Array.from({length:N-1},(_,i) => [Q((i+1)*S,W,Z0+2),Q((i+1)*S,W,H-1)]),mixC(DIM,TONE,.35),.6,.7);
    flat(sq(0,0,W,W),TOP); });
  const pocket = (x,y) => { const a = x*S+g, b = y*S+g, c = (x+1)*S-g, e = (y+1)*S-g; return {x,y,a,b,c,e,o:sq(a,b,c,e)}; };
  const dig = ({a,b,c,e,o}) => { flat(o,WD); r2sol([Q(a,b),Q(a+d,b+d),Q(a+d,e),Q(a,e)],WL); r2sol(sq(a+d,b+d,c,e),FLOOR); rim(o,.6,EDGE); };
  const cafewafBean = (p,col,seed) => { const m = Q((p.a+p.c)/2,(p.b+p.e)/2-1.2), ang = ((seed*53)%28-14)*Math.PI/180, ca = Math.cos(ang), sa = Math.sin(ang), rot = q => [m[0]+(q[0]-m[0])*ca-(q[1]-m[1])*sa,m[1]+(q[0]-m[0])*sa+(q[1]-m[1])*ca];
    r2sol(r2el(m[0],m[1],4.8,3.2,16).map(rot),col);
    r2ln(bend([m[0]-3.5,m[1]-1],[m[0],m[1]+.5],[m[0]+3.5,m[1]],6).map(rot),mixC(col,'#f8f3ea',.5),.75); };
  const cats = [
    {s:'coffee',lab:'coffee',v:38,c:'#96674a',rep:[1,0],note:'just a coffee: 38 of the 100'},
    {s:'cake',lab:'cake',v:27,c:'#2f7d6e',rep:[0,5],note:'coffee and cake: 27 of the 100, the green beans'},
    {s:'lunch',lab:'lunch',v:21,c:'#5d3a28',rep:[0,7],note:'stayed for lunch: 21 of the 100'},
    {s:'take',lab:'takeaway',v:14,c:'#a8793d',rep:[9,9],note:'takeaway: 14 of the 100, cup and gone'}], spots = {};
  let from = 0;
  cats.forEach(({s,v,c,rep,note}) => { const end = from+v, f0 = from;
    PT(note,() => { for (let i = f0; i < end; i++){ const p = pocket(i%N,Math.floor(i/N)); dig(p); cafewafBean(p,c,i); } },{lift:[0,-5]});
    const p = pocket(...rep); spots[s] = Q((p.a+p.c)/2+1,(p.b+p.e)/2+1); from = end; });
  PT('a waffle about two fingers thick',() => { lid([Q(0,0,H),Q(W,0,H),Q(W,0,Z0),Q(W,W,Z0),Q(0,W,Z0),Q(0,W,H)],1.3); ink([Q(0,W,H),Q(W,W,H),Q(W,0,H)],1); ink([Q(W,W,H),Q(W,W,Z0)],.9); });
  PT('a takeaway cup, for the fourteen on the move',() => { const x = 462, y = 334;
    r2sol(r2el(x+2,y+1,20,4,24),'#5e5f6b',.12);
    const body = [[x-12,y-40],[x+12,y-40],[x+9,y],[x-9,y]]; r2sol(body,'#f2ead8');
    r2sol([[x-11,y-26],[x+11,y-26],[x+9.9,y-13],[x-9.9,y-13]],'#c8a06a'); r2ln([[x-9,y-24],[x-8,y-15]],'#e8d9b8',1,.8);
    const lid2 = [[x-13,y-46],[x+13,y-46],[x+13,y-40],[x-13,y-40]]; r2sol(lid2,'#e8dcc4'); r2sol(rrect(x-4,y-49,8,3.5,1.5),'#e8dcc4');
    rim(body,1.05,r2I); rim(lid2,1,r2I); r2ln([[x-10,y-36],[x-8,y-5]],'#fbfbfb',1.4,.6);
    MOVE('steam',() => r2ln(bend([x+1,y-52],[x+6,y-60],[x+1,y-68]),'#b6ae9f',.9),0); });
  PT('a cafetière of the house blend, waiting',() => { const x = 447, y = 108;
    r2sol(r2el(x+2,y+1,17,3.5,20),'#5e5f6b',.12);
    const body = [[x-13,y-44],[x+13,y-44],[x+13,y-4],[x+9,y],[x-9,y],[x-13,y-4]]; r2sol(body,'#e9e5d6',.72);
    r2sol([[x-12,y-29],[x+12,y-29],[x+12,y-4],[x+9,y],[x-9,y],[x-12,y-4]],'#7a4a30',.85);
    r2ln([[x-12,y-29],[x+12,y-29]],'#5d3a28',.8);
    r2sol([[x-14,y-48],[x+14,y-48],[x+14,y-44],[x-14,y-44]],'#c9b083');
    r2ln([[x,y-48],[x,y-57]],'#8a7f6d',2); r2dot(x,y-60,3.2,'#8a7f6d');
    r2ln(bend([x+13,y-42],[x+22,y-30],[x+13,y-12]),'#8a7f6d',2.2);
    rim(body,1,r2I); r2ln([[x-9,y-40],[x-10,y-8]],'#fbfbfb',1.2,.6); });
  [['coffee',14,64,true],['cake',14,162,true],['lunch',14,258,true],['take',14,372,true]].forEach(([s,tx,ty,left]) => {
    const cat = cats.find(q => q.s === s), w = cat.lab.length*11.6;
    lead([left ? tx+w+8 : tx-8,ty-6],spots[s],left ? 1 : -1);
    TX(tx,ty,cat.lab,{cap:true,size:15.5}); TX(tx,ty+18,`${cat.v} of 100`,{size:15,col:LN}); });
}});
