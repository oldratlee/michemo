# minicharts usage

## usage demo 1

Prompt:

Use Minicharts to create a visual about a small neighbourhood café. Use #2f7d6e as the accent colour, with warm neutrals around it. Make three variations, then help me refine the one I choose.

Created files:

- `cafe/cafe.html` — 单页三变体展示（"one Saturday, drawn three ways"），内联 minicharts 引擎与示例
- `cafe/cafe.js` — 咖啡店绘图源码（饼图、柱状图、华夫图等）
- `cafe/cafe.png` — 页面截图

## usage demo 2

Prompt:

画一张汉斯·罗斯林的“财富与健康”气泡图：横轴人均收入（对数刻度），纵轴预期寿命，气泡大小表示人口，颜色区分四个大洲。标题、坐标轴、图例、标注全部用中文，标出中国、印度、美国、尼日利亚四个国家。输出一个能在浏览器打开的文件。

> 推荐几个给Agent的可视化作图技能 https://zhuanlan.zhihu.com/p/2107314609707340278

实现了两个版本：

### 版本 1：精选国家

- `wealth/wealth.html` — 独立可打开页面：2023 年 25 个国家、四个大洲（亚洲/非洲/欧洲/美洲），标出中国、印度、美国、尼日利亚
- `wealth/wealth.js` — 绘图源码（热气球场上的气球气泡图）
- `wealth/wealth.png` — 页面截图

### 版本 2：完整经济体

- `wealth/wealth-full.html` — 独立可打开页面：2025 年 197 个三项数据齐全的国家和地区（世界银行 WDI 口径；预期寿命 2025 年值尚未发布，取 2024 年最新值）
- `wealth/full.js` — 绘图源码
- `wealth/full_data.js` — 页面内联数据
- `wealth/build_full.py` — 把 minicharts 引擎/示例、数据和 `full.js` 拼成单文件 HTML
- `wealth/prepare_data.py` — 从世界银行快照生成数据文件
- `wealth/world2025.json` / `world2025.csv` — 197 个经济体的完整数据
- `wealth/world2025_missing.csv` — 20 个缺人均收入（PPP）未绘制的经济体清单
- 数据快照：`wealth/wb3_NY.GDP.PCAP.PP.CD.json`（人均 GDP PPP）、`wealth/wb3_SP.DYN.LE00.IN.json`（预期寿命）、`wealth/wb3_SP.POP.TOTL.json`（总人口）、`wealth/wb_countries.json`、`wealth/zh_countries.json`、`wealth/iso_regions.json`
- `wealth/wealth-full.png` — 页面截图

## april-zhu.com

### april-zhu.com/minicharts

Minicharts: 54 ways to draw your numbers

Give it your numbers and it draws the chart as something from your own subject, like your spending as a pie of coins. Drawn by hand, to scale, and touchable.


```sh
mkdir -p ~/.claude/skills && curl -fsSL https://april-zhu.com/minicharts/minicharts.tar.gz | tar -xz -C ~/.claude/skills
```

## april-zhu.com/tinycharts

Tinycharts: 28 ways to draw how things work

Hand-drawn charts you can play. Each one has a real statechart behind it, so every button follows the rules of the thing it shows.

```sh
mkdir -p ~/.claude/skills && curl -fsSL https://april-zhu.com/tinycharts/tinycharts.tar.gz | tar -xz -C ~/.claude/skills
```
