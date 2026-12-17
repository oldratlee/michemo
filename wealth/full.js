/* 财富与健康 · 完整国家集：1400 x 900 的大画布，所有有数据的经济体 */
const WHC = {
  '亚洲/大洋洲': {base:'#d9a94e', band:'#f2ddb0'},
  '非洲': {base:'#c07452', band:'#e6bd93'},
  '欧洲': {base:'#7e9fb5', band:'#d3e0e7'},
  '美洲': {base:'#91a977', band:'#dbe5c4'}
};
const WHI = '#5e5f6b';
const whX = g => 120 + (Math.log10(g)-Math.log10(500))/(Math.log10(160000)-Math.log10(500))*1200;
const whY = l => 120 + (88-l)/38*660;
const whR = p => Math.max(1.5, 1.5*Math.sqrt(p/1e6));

/* 一只气球：球体宽 2r，面积随人口；小球简化，大气球有分瓣、色带和吊篮 */
const whBalloon = (cx, cy, r, base, band, v) => {
  const env = spline([
    [cx, cy-r*1.03],
    [cx+r*.64, cy-r*.82],
    [cx+r*.99, cy-r*.12],
    [cx+r*.84, cy+r*.55],
    [cx+r*.34, cy+r*.97],
    [cx, cy+r*1.03],
    [cx-r*.34, cy+r*.97],
    [cx-r*.84, cy+r*.55],
    [cx-r*.99, cy-r*.12],
    [cx-r*.64, cy-r*.82]
  ], true, Math.max(2, Math.min(8, r*.12)));
  flat(env, base);
  const detail = r > 7 ? 2 : r > 3 ? 1 : 0;
  if (detail){
    clipped(env, () => {
      const y0 = cy-r*.4+(v-1)*r*.06, y1 = y0+r*.18;
      r3sol([[cx-r,y0],[cx+r,y0],[cx+r,y1],[cx-r,y1]], band);
      rule([[[cx-r,y0],[cx+r,y0]],[[cx-r,y1],[cx+r,y1]]], mixC(band, TONE, .35), r>8?1:.6, .85);
      if (detail === 2) r3sol(r3el(cx-r*.46, cy-r*.18, r*.3, r*.55, 24), '#fbfbfb', .2);
      for (const u of (detail === 2 ? [-1, 0, 1] : [0])){
        const seam = spline([
          [cx+u*r*.14, cy-r*.99],
          [cx+u*r*.9, cy-r*.2],
          [cx+u*r*.84, cy+r*.42],
          [cx+u*r*.3, cy+r*.96]
        ], false, 2);
        r3ln(seam, mixC(base, TONE, .35), r>10?1.1:.7, .85);
      }
    });
    if (r > 18){ const vent = r3el(cx, cy-r*.9, r*.15, r*.045, 14); r3sol(vent, mixC(base, TONE, .42), .9); rim(vent, .9, INK); }
  }
  rim(env, r>26?2.2:r>8?1.5:1.0, INK);
  const ty = cy+r*.96;
  if (detail){
    const neck = [[cx-r*.18, ty],[cx+r*.18, ty],[cx+r*.1, ty+r*.15],[cx-r*.1, ty+r*.15]];
    r3sol(neck, mixC(base, TONE, .32)); rim(neck, r>10?1.1:.7, INK);
    const by = cy+r*1.1+Math.max(3, r*.18), bw = Math.max(5, r*.5), bh = Math.max(3, r*.26);
    line([[cx-r*.1, ty+r*.15],[cx-bw*.44, by]], {w:r>10?1:.55, col:WHI, over:0});
    line([[cx+r*.1, ty+r*.15],[cx+bw*.44, by]], {w:r>10?1:.55, col:WHI, over:0});
    const bk = rrect(cx-bw/2, by, bw, bh, Math.min(3, bh*.2));
    r3sol(bk, '#c8a16d'); rim(bk, r>10?1.1:.6, INK);
    if (bw > 10) rule([
      [[cx-bw/2+2, by+bh*.5],[cx+bw/2-2, by+bh*.5]],
      [[cx-bw*.15, by+1],[cx-bw*.15, by+bh-1]],
      [[cx+bw*.15, by+1],[cx+bw*.15, by+bh-1]]
    ], mixC('#c8a16d', TONE, .4), .6, .85);
  }
};

const whLab = (name, tx, ty, ax, ay, bx, by) => {
  TX(tx, ty, name, {size:26, col:RED});
  const pts = Math.abs(by-ay) < 5 ? [[ax,ay],[bx,by]] : [[ax,ay],[bx + (ax < bx ? -14 : 14), ay],[bx,by]];
  line(pts, {w:1.5, col:RED, over:0});
  out.push(`<circle cx="${n1(ax)}" cy="${n1(ay)}" r="4" fill="${PAPER}" stroke="${RED}" stroke-width="1.3"/><circle cx="${n1(bx)}" cy="${n1(by)}" r="3" fill="${RED}"/>`);
};

function whDraw(){
  const sheet = rrect(16, 16, 1368, 868, 12);
  out.push(`<defs><linearGradient id="whFullSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8eff3"/><stop offset=".55" stop-color="#f2ece0"/><stop offset="1" stop-color="#f8efdc"/></linearGradient></defs>`);
  out.push(`<path d="${pathOf(sheet)}Z" fill="url(#whFullSky)"/>`);
  /* 远处的地平线和一片很淡的草地，给气球一个落脚的地方 */
  const field = [...spline([[16,756],[200,744],[400,756],[600,746],[800,756],[1000,744],[1200,756],[1384,744]], false, 4), [1384,884], [16,884]];
  wash(field, '#e3e8d2', {dx:0, dy:0});
  line(field.slice(0, -2), {w:1.1, col:mixC('#b6c6a9', TONE, .18), over:0});

  /* 坐标轴：一张大纸上的收入—寿命平面 */
  PT('坐标轴：横轴人均收入，每一大格十倍；纵轴预期寿命。', () => {
    const G = '#b6ae9f';
    [60,70,80].forEach(v => rule([[[120, whY(v)],[1320, whY(v)]]], G, .8, .26));
    [1000,10000,100000].forEach(g => rule([[[whX(g),120],[whX(g),780]]], G, .8, .22));
    const post = [[104,100],[112,100],[112,794],[104,794]];
    wash(post, '#cfb089', {dx:0, dy:0}); rim(post, 1.6, INK);
    const cap = [[101,100],[115,100],[115,94],[101,94]]; wash(cap, '#e3cba1', {dx:0, dy:0}); rim(cap, 1.2, INK);
    [50,60,70,80].forEach(v => {
      stem([104, whY(v)],[112, whY(v)], 1.6, mixC('#cfb089', TONE, .35));
      TX(96, whY(v)+7, String(v), {anchor:'end', size:20, col:LN});
    });
    const bt = [[104,780],[1322,780],[1322,794],[104,794]], bf = [[104,794],[1322,794],[1322,806],[104,806]];
    wash(bt, '#dec79e', {dx:0, dy:0}); r3sol(bf, '#c2a878'); rim(bt, 1.3, INK); rim(bf, 1.3, INK);
    [2000,3000,5000,20000,30000,50000].forEach(g => stem([whX(g), 780],[whX(g), 789], 1.1, mixC('#c2a878', TONE, .2)));
    [['500',500,'start'],['1千',1000,'middle'],['1万',10000,'middle'],['10万',100000,'end'],['16万',160000,'end']].forEach(([s, g, anchor]) => {
      const x = whX(g); stem([x, 776],[x, 794], 2, INK);
      TX(x, 830, s, {anchor, size:20, col:LN});
    });
    TX(720, 862, '人均收入（美元，购买力平价，对数刻度）', {anchor:'middle', size:20, col:LN});
    TX(46, 450, '预期寿命（岁）', {anchor:'middle', size:20, col:LN, rot:-90});
  });

  /* 图例：四个颜色组 */
  PT('颜色是洲：亚洲/大洋洲、非洲、欧洲、美洲。', () => {
    for (const [n, lx] of [['亚洲/大洋洲',180],['非洲',400],['欧洲',540],['美洲',680]]){
      const co = WHC[n];
      const e = spline([[lx,64],[lx+8,69],[lx+9,79],[lx+4,87],[lx,90],[lx-4,87],[lx-9,79],[lx-8,69]], true, 2);
      flat(e, co.base); clipped(e, () => r3sol([[lx-10,75],[lx+10,75],[lx+10,80],[lx-10,80]], co.band));
      rim(e, 1.1, INK);
      r3sol(rrect(lx-3.2, 94, 6.4, 4.4, 1.2), '#c8a16d'); rim(rrect(lx-3.2, 94, 6.4, 4.4, 1.2), .7, INK);
      line([[lx-1.8, 90],[lx-3, 94]], {w:.6, col:WHI, over:0});
      line([[lx+1.8, 90],[lx+3, 94]], {w:.6, col:WHI, over:0});
      TX(lx+16, 82, n, {size:22});
    }
  });

  /* 所有国家：按人口从大到小画，小球压在大球前面 */
  let k = 0;
  [...WHDATA].sort((a,b) => b.p - a.p).forEach(d => {
    const x = whX(d.g), y = whY(d.l), r = whR(d.p), co = WHC[d.c], v = (k++)%3;
    const band = v === 0 ? co.band : v === 1 ? mixC(co.base, TONE, .22) : '#f3e8cd';
    PT(d.note, () => {
      out.push(`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(Math.max(r+5, 8))}" fill="none" pointer-events="all"/>`);
      whBalloon(x, y, r, co.base, band, v);
    }, {lift:[0,-6]});
  });

  /* 四个国家，红字写在场外 */
  const get = n => { const d = WHDATA.find(x => x.n === n), x = whX(d.g), y = whY(d.l), r = whR(d.p); return {d,x,y,r}; };
  const C = get('中国'), I = get('印度'), U = get('美国'), N = get('尼日利亚');
  whLab('中国', 800, 190, 856, 186, C.x-C.r*.62, C.y-C.r*.78);
  whLab('印度', 560, 340, 616, 336, I.x + I.r*Math.cos(200*Math.PI/180), I.y + I.r*Math.sin(200*Math.PI/180));
  whLab('美国', 1300, 300, 1296, 296, U.x+U.r*.98, U.y-U.r*.15);
  whLab('尼日利亚', 770, 762, 766, 752, N.x+N.r*.98, N.y);

  lid(sheet, 1.4);
}

begin(20231214); LOOSE = .22; whDraw(); finish(); LOOSE = 0;
