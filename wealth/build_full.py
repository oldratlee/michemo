#!/usr/bin/env python3
import pathlib, re, colorsys, html
ROOT = pathlib.Path(__file__).resolve().parent
A = pathlib.Path('/Users/jerry/.config/comagic/skills/minicharts/assets')
read = lambda p: pathlib.Path(p).read_text(encoding='utf8')

SAT, LIFT = .8, .08
PIGMENTS = [(13,.56),(40,.74),(86,.34),(150,.28),(208,.3),(345,.42)]
def soften(m):
    r,g,b = (int(m[0][i:i+2],16)/255 for i in (1,3,5))
    h,l,s = colorsys.rgb_to_hls(r,g,b)
    if l > .3: l += (.8-l)*LIFT
    if .2 < l < .58: l += (.62-l)*.42
    if s > .04:
        d,cap = min(PIGMENTS,key=lambda a: min(abs(a[0]-h*360),360-abs(a[0]-h*360)))
        e = (d-h*360+180)%360-180
        h = ((h*360+e*.6)%360)/360; s = min(cap,s*SAT)
    return '#'+''.join(f'{round(v*255):02x}' for v in colorsys.hls_to_rgb(h,l,s))
soft = lambda js: re.sub(r'#[0-9a-fA-F]{6}\b',soften,js)

js = (read(A/'engine.js') + '\n' + read(A/'examples.js') + '\n'
      + read(ROOT/'full_data.js') + '\n' + soft(read(ROOT/'full.js')) + '\n' + r'''
/* 触碰：气泡抬起，其余变淡，下面一行换成这只气球的数字 */
(() => {
  const card = document.querySelector('.card');
  const note = document.getElementById('note');
  const base = note.textContent;
  let active = null;
  const rest = () => { if (active){ active.classList.remove('on'); active = null; } card.classList.remove('live'); note.textContent = base; };
  const wake = g => { if (!g || g === active) return; if (active) active.classList.remove('on'); active = g; g.classList.add('on'); card.classList.add('live'); note.textContent = g.dataset.n; };
  document.querySelectorAll('#art g.p').forEach(g => {
    g.addEventListener('pointerenter', () => wake(g));
    g.addEventListener('pointerdown', e => { e.preventDefault(); wake(g); });
    g.addEventListener('focus', () => wake(g));
    g.addEventListener('blur', () => setTimeout(() => { if (!document.activeElement?.closest?.('#art g.p')) rest(); }, 0));
  });
  document.addEventListener('pointerover', e => { const g = e.target.closest?.('#art g.p'); if (g) wake(g); else if (e.pointerType === 'mouse') rest(); });
  document.addEventListener('pointerdown', e => { const g = e.target.closest?.('#art g.p'); if (g) wake(g); else rest(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') rest(); });
})();
''')

NOTE = '每个气球是一个国家或地区：面积按人口，颜色是洲。横轴人均收入（购买力平价，对数），纵轴预期寿命。碰一下看数字。'
page = f'''<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>财富与健康 · 197 个国家和地区</title>
<script>addEventListener("error",e => {{ const h = document.documentElement; h.dataset.errors = ((h.dataset.errors || "")+" "+e.message).trim(); }});</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Gaegu:wght@400;700&family=Young+Serif&display=swap">
<style>
:root{{--desk:#e3dac8;--paper:#fbf6ec;--ink:#2f261e;--soft:#6f6150;--red:#b23a38;--shade:#cdbfa8;
  --serif:"Young Serif","Songti SC","Noto Serif CJK SC",Georgia,serif;
  --hand:"Gaegu","Kaiti SC","STKaiti","Songti SC","Noto Serif CJK SC",serif;
  --sans:"DM Sans","PingFang SC","Noto Sans CJK SC",system-ui,sans-serif}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--desk);color:var(--ink);font-family:var(--sans);padding:38px 24px 48px;
  padding-left:max(24px,env(safe-area-inset-left,0px));padding-right:max(24px,env(safe-area-inset-right,0px))}}
.page{{max-width:1480px;margin:0 auto}}
#top h1{{font:400 clamp(44px,6.2vw,86px)/1 var(--serif);letter-spacing:-.01em;margin:0}}
#top h2{{font:400 clamp(20px,2.2vw,30px)/1.2 var(--serif);margin:10px 0 0}}
#top p{{font:400 clamp(17px,1.5vw,21px)/1.35 var(--hand);color:var(--red);margin:10px 0 0;font-size-adjust:none}}
.card{{background:var(--paper);border:1px solid var(--ink);border-radius:4px;margin-top:26px;overflow:hidden}}
.cap{{display:flex;align-items:baseline;gap:8px 16px;flex-wrap:wrap;padding:14px 22px;border-bottom:1px solid var(--ink)}}
.cap h3{{font:400 27px/1.1 var(--serif);margin:0}}
.cap p{{font:400 19px/1.2 var(--hand);color:var(--soft);margin:0;font-size-adjust:none}}
.sheet{{overflow-x:auto}}
#art{{display:block;width:100%;height:auto;aspect-ratio:1400/900;min-width:900px}}
#note{{font:400 21px/1.35 var(--hand);font-size-adjust:none;color:var(--red);margin:0;padding:13px 22px 16px;border-top:1px dashed var(--shade);min-height:3.2em}}
footer{{margin-top:20px;font-size:14px;line-height:1.6;color:var(--soft);max-width:110ch}}
footer p{{margin:0 0 8px}}
footer a{{color:inherit}}
text{{user-select:none}}
text.it,text.cap{{font-family:var(--hand);font-size-adjust:none;letter-spacing:.2px}}
text.ser{{font-family:var(--serif)}}
.p{{cursor:pointer;outline:none;transition:opacity .16s,transform .22s cubic-bezier(.3,.8,.3,1)}}
.live .p:not(.on){{opacity:.24}}
.p.on{{transform:translate(var(--dx,0),var(--dy,0))}}
.p:focus-visible{{outline:2px solid var(--red);outline-offset:2px}}
@media (max-width:700px){{#top h1{{font-size:44px}} .cap h3{{font-size:23px}} #note{{font-size:18px}}}}
</style>
</head>
<body>
<div class="page">
<header id="top">
  <h1>财富与健康</h1>
  <h2>2025 年 · 197 个有完整数据的国家和地区</h2>
  <p>红字标出中国、印度、美国、尼日利亚；其余国家或地区点开看数字。</p>
</header>
<article class="card">
  <div class="cap"><h3>气泡图</h3><p>2025 年的世界：197 个国家和地区</p></div>
  <div class="sheet"><svg id="art" viewBox="0 0 1400 900" role="img" aria-label="财富与健康：2025 年各国人均收入、预期寿命与人口的气泡图"></svg></div>
  <p id="note">{NOTE}</p>
</article>
<footer>
  <p>数据：世界银行世界发展指标（WDI），2025 年；人均 GDP（购买力平价，NY.GDP.PCAP.PP.CD）、出生时预期寿命（SP.DYN.LE00.IN）、总人口（SP.POP.TOTL）。预期寿命 2025 年值尚未发布，取 2024 年最新值；个别国家收入取 2024 或 2023 年最近值。世界银行口径的 217 个经济体中，197 个三项数据齐全；20 个缺收入数据未画，如古巴、委内瑞拉、朝鲜。</p>
  <p>大洋洲并入亚洲色。人口约 100 万以下的国家和地区用最小圆点表示，面积不再严格按人口；点开可看准确人口。数据来源：<a href="https://data.worldbank.org" target="_blank" rel="noreferrer">World Bank Open Data</a>。</p>
  <p>Drawn with <a href="https://april-zhu.com/minicharts" target="_blank" rel="noreferrer">Minicharts</a> by April Zhu.</p>
</footer>
</div>
<script>
{js}
</script>
</body>
</html>
'''
(ROOT/'wealth-full.html').write_text(page, encoding='utf8')
print('wrote wealth-full.html', len(page)//1024, 'KB')
