/* 财富与健康：热气球场上的气泡图 */
const whFmt = n => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
const whInk = '#5e5f6b';
const whCO = {
  '亚洲': {base:'#d9a94e', band:'#f2ddb0'},
  '非洲': {base:'#c07452', band:'#e6bd93'},
  '欧洲': {base:'#7e9fb5', band:'#d3e0e7'},
  '美洲': {base:'#91a977', band:'#dbe5c4'}
};
/* 一个气球：球体宽 2r，面积随人口走；球面分瓣，腰间一道色带，下面吊篮 */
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
  ], true, 2);
  flat(env, base);
  clipped(env, () => {
    const y0 = cy-r*.4+(v-1)*r*.07, y1 = y0+r*.19;
    r3sol([[cx-r,y0],[cx+r,y0],[cx+r,y1],[cx-r,y1]], band);
    rule([[[cx-r,y0],[cx+r,y0]],[[cx-r,y1],[cx+r,y1]]], mixC(band, TONE, .35), .5, .85);
    r3sol(r3el(cx-r*.46, cy-r*.18, r*.3, r*.55, 24), '#fbfbfb', .2);
    for (const u of (r > 7 ? [-1, 0, 1] : [0])){
      const seam = spline([
        [cx+u*r*.14, cy-r*.99],
        [cx+u*r*.9, cy-r*.2],
        [cx+u*r*.84, cy+r*.42],
        [cx+u*r*.3, cy+r*.96]
      ], false, 2);
      r3ln(seam, mixC(base, TONE, .35), .55, .85);
    }
  });
  if (r > 8){ const vent = r3el(cx, cy-r*.9, r*.15, r*.045, 14); r3sol(vent, mixC(base, TONE, .42), .9); rim(vent, .5, INK); }
  rim(env, r > 16 ? 1.25 : 1.05, INK);
  const ty = cy+r*.96;
  const neck = [[cx-r*.18, ty],[cx+r*.18, ty],[cx+r*.1, ty+r*.15],[cx-r*.1, ty+r*.15]];
  r3sol(neck, mixC(base, TONE, .32)); rim(neck, .75, INK);
  const by = cy+r*1.1+Math.max(2.6, r*.18), bw = Math.max(5.6, r*.52), bh = Math.max(3.4, r*.27);
  line([[cx-r*.1, ty+r*.15],[cx-bw*.44, by]], {w:.55, col:whInk, over:0});
  line([[cx+r*.1, ty+r*.15],[cx+bw*.44, by]], {w:.55, col:whInk, over:0});
  const bk = rrect(cx-bw/2, by, bw, bh, 1.6);
  r3sol(bk, '#c8a16d'); rim(bk, .8, INK);
  if (bw > 9) rule([
    [[cx-bw/2+1.5, by+bh*.5],[cx+bw/2-1.5, by+bh*.5]],
    [[cx-bw*.15, by+1],[cx-bw*.15, by+bh-1]],
    [[cx+bw*.15, by+1],[cx+bw*.15, by+bh-1]]
  ], mixC('#c8a16d', TONE, .4), .5, .85);
};
/* 四个国家的红色标注：名字在图外，引线落到气球上 */
const whCountry = (x, y, s, a, b) => {
  TX(x, y, s, {size:16, col:RED});
  const pts = Math.abs(b[1]-a[1]) < 4 ? [a, b] : [a, [b[0]+(a[0] < b[0] ? -8 : 8), a[1]], b];
  line(pts, {w:.95, col:RED, over:0});
  out.push(`<circle cx="${n1(a[0])}" cy="${n1(a[1])}" r="2.4" fill="${PAPER}" stroke="${RED}" stroke-width=".9"/><circle cx="${n1(b[0])}" cy="${n1(b[1])}" r="1.8" fill="${RED}"/>`);
};

card({id:'wealth', name:'气泡图', of:'2023 年的世界：财富与健康',
  note:'面积按人口：中国 14.1亿，美国 3.35亿。颜色是洲；向右每格收入十倍，向上更长寿。点气球看数字。',
  draw(){
    const D = [
      ['中国','亚洲',23400,78.6,1410,'14.1亿'],
      ['印度','亚洲',9200,70.4,1430,'14.3亿'],
      ['日本','亚洲',51000,84.0,124,'1.24亿'],
      ['印度尼西亚','亚洲',15000,68.3,278,'2.78亿'],
      ['越南','亚洲',15000,74.6,98,'9800万'],
      ['巴基斯坦','亚洲',6600,66.4,240,'2.4亿'],
      ['尼日利亚','非洲',5900,54.5,223,'2.23亿'],
      ['埃塞俄比亚','非洲',3700,65.6,126,'1.26亿'],
      ['肯尼亚','非洲',6000,63.6,55,'5500万'],
      ['南非','非洲',15000,62.3,60,'6000万'],
      ['埃及','非洲',17000,70.2,112,'1.12亿'],
      ['英国','欧洲',54000,81.3,68,'6800万'],
      ['德国','欧洲',63000,81.2,84,'8400万'],
      ['波兰','欧洲',45000,78.0,37,'3700万'],
      ['美国','美洲',82700,78.4,335,'3.35亿'],
      ['巴西','美洲',20000,75.9,216,'2.16亿'],
      ['刚果民主共和国','非洲',1500,62.0,102,'1.02亿'],
      ['乌干达','非洲',3000,63.6,48,'4800万'],
      ['加纳','非洲',6700,64.1,34,'3400万'],
      ['阿尔及利亚','非洲',13000,77.1,45,'4500万'],
      ['尼泊尔','亚洲',5000,70.4,30,'3000万'],
      ['缅甸','亚洲',5000,66.0,54,'5400万'],
      ['苏丹','非洲',4000,65.0,48,'4800万'],
      ['安哥拉','非洲',7000,62.0,36,'3600万'],
      ['沙特阿拉伯','亚洲',60000,78.0,37,'3700万']
    ];
    const X = g => 84+(Math.log10(g)-3)*206, Y = l => 356-(l-50)*8, R = p => .78*Math.sqrt(p);
    const pan = rrect(14, 14, 492, 392, 10);
    out.push(`<defs><linearGradient id="whSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe9ee"/><stop offset=".55" stop-color="#efe9d9"/><stop offset="1" stop-color="#f6ead2"/></linearGradient><radialGradient id="whSun"><stop offset="0" stop-color="#eed08c" stop-opacity=".85"/><stop offset="1" stop-color="#eed08c" stop-opacity="0"/></radialGradient></defs>`);
    /* 黎明的天空、低太阳、两道远山和一片草地 */
    PT('气球节的清晨：天刚亮，太阳还低', () => { clipped(pan, () => {
      out.push(`<path d="${pathOf(pan)}Z" fill="url(#whSky)"/>`);
      out.push(`<circle cx="452" cy="296" r="44" fill="url(#whSun)"/>`);
      const sun = r3el(452, 296, 15, 15, 28); r3sol(sun, '#e8c987'); rim(sun, .9, '#c8a35f');
      const far = [...spline([[14,340],[70,318],[130,330],[200,312],[270,328],[340,314],[410,330],[470,318],[506,330]], false, 4), [506,420], [14,420]];
      wash(far, '#c3cfc3', {dx:0, dy:0});
      const field = [...spline([[14,344],[90,338],[170,344],[250,337],[330,343],[410,336],[506,342]], false, 4), [506,420], [14,420]];
      wash(field, '#d7dfc5', {dx:0, dy:0});
      /* 一顶小帐篷，气球节的落脚处 */
      const tx = 96, ty = 344;
      r3shad(tx+4, ty+2, 24, 3, .12);
      const tent = [[tx-23,ty],[tx,ty-26],[tx+23,ty]];
      wash(tent, '#e8d6b0', {dx:0, dy:0}); rim(tent, 1, INK);
      const door = [[tx-6.5,ty],[tx,ty-15],[tx+6.5,ty]];
      flat(door, '#b98d63'); rim(door, .8, INK);
      line([[tx,ty-26],[tx,ty]], {w:.55, col:mixC('#e8d6b0', TONE, .35), over:0});
      line([[tx-11,ty-12.5],[tx+11,ty-12.5]], {w:.55, col:mixC('#e8d6b0', TONE, .25), over:0});
      line([[tx-22,ty-1],[tx+22,ty-1]], {w:.8, col:mixC('#e8d6b0', TONE, .25), over:0});
      line([[tx,ty-26],[tx,ty-34]], {w:.8, col:LN, over:0});
      const flag = [[tx,ty-34],[tx+8,ty-31],[tx,ty-28]];
      flat(flag, '#c8a16d'); rim(flag, .6, INK);
      for (let i = 0; i < 38; i++){
        const gx = 20+i*12.8, gy = 344+((i*29)%8);
        r3ln([[gx-2.5, gy-3],[gx, gy],[gx+.4, gy-5],[gx+1, gy],[gx+3.5, gy-2.5]], '#9aad7b', .7, .55);
      }
    }); lid(pan, 1.2); });
    /* 网格：每十岁一道，淡淡的 */
    [50,60,70,80].forEach(v => rule([[[88, Y(v)],[496, Y(v)]]], '#b6ae9f', .6, .42));
    /* 坐标轴：一根木桩和一块木板，刻度是真的，横轴对数 */
    PT('坐标轴：横轴人均收入，每一大格十倍；纵轴预期寿命。', () => {
      const post = [[74,76],[82,76],[82,374],[74,374]];
      wash(post, '#cfb089', {dx:0, dy:0}); rim(post, 1.05, INK);
      const cap = [[72,76],[84,76],[84,71],[72,71]]; wash(cap, '#e3cba1', {dx:0, dy:0}); rim(cap, .8, INK);
      [50,60,70,80].forEach(v => {
        stem([74, Y(v)],[82, Y(v)], 1.2, mixC('#cfb089', TONE, .35));
        TX(68, Y(v)+4.5, String(v), {anchor:'end', size:14, col:LN});
      });
      const bt = [[74,348],[498,348],[498,355],[74,355]], bf = [[74,355],[498,355],[498,362],[74,362]];
      wash(bt, '#dec79e', {dx:0, dy:0}); r3sol(bf, '#c2a878'); rim(bt, .9, INK); rim(bf, .9, INK);
      [2000,3000,5000,20000,30000,50000].forEach(g => stem([X(g), 348],[X(g), 355], .8, mixC('#c2a878', TONE, .2)));
      [['1千',84,'start'],['1万',290,'middle'],['10万',496,'end']].forEach(([s, x, anchor]) => {
        stem([x, 346],[x, 362], 1.4, INK);
        TX(x, 379, s, {anchor, size:14.5, col:LN});
      });
      TX(290, 399, '人均收入（美元，对数刻度）', {anchor:'middle', size:14.5, col:LN});
      TX(32, 222, '预期寿命（岁）', {anchor:'middle', size:14.5, col:LN, rot:-90});
    });
    /* 图例：四种颜色的气球 */
    PT('颜色是洲：亚洲、非洲、欧洲、美洲。', () => {
      for (const [n, lx] of [['亚洲',86],['非洲',150],['欧洲',214],['美洲',278]]){
        const co = whCO[n];
        const e = spline([[lx,28],[lx+5,31],[lx+6,37],[lx+3,42],[lx,44],[lx-3,42],[lx-6,37],[lx-5,31]], true, 2);
        flat(e, co.base); clipped(e, () => r3sol([[lx-7,35],[lx+7,35],[lx+7,38.5],[lx-7,38.5]], co.band));
        rim(e, .8, INK);
        r3sol(rrect(lx-2.4, 47, 4.8, 3.4, 1), '#c8a16d'); rim(rrect(lx-2.4, 47, 4.8, 3.4, 1), .5, INK);
        line([[lx-1.2, 44],[lx-2, 47]], {w:.45, col:whInk, over:0});
        line([[lx+1.2, 44],[lx+2, 47]], {w:.45, col:whInk, over:0});
        TX(lx+11, 42, n, {size:14.5});
      }
    });
    /* 气球，按人口从大到小画，小的压在前面 */
    let k = 0;
    [...D].sort((a, b) => b[4]-a[4]).forEach(([n, c, g, le, pop, ps]) => {
      const xx = X(g), yy = Y(le), r = R(pop), co = whCO[c], v = (k++)%3;
      const band = v === 0 ? co.band : v === 1 ? mixC(co.base, TONE, .22) : '#f3e8cd';
      PT(`${n}：人均收入 ${whFmt(g)} 美元，预期寿命 ${le} 岁，人口 ${ps}`, () => {
        whBalloon(xx, yy, r, co.base, band, v);
      }, {lift:[0,-5]});
    });
    /* 四个国家的名字，红笔写在场外 */
    whCountry(248, 86, '中国', [284,82], [348,104]);
    whCountry(204, 152, '印度', [241,148], [263,170]);
    whCountry(460, 180, '美国', [496,176], [492,128]);
    whCountry(140, 326, '尼日利亚', [209,322], [230,320]);
  }});
