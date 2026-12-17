#!/usr/bin/env python3
"""Rebuild world2025.csv / world2025.json / full_data.js from the committed World Bank snapshots.

Inputs (snapshots in this folder):
  wb_countries.json            World Bank country list + region
  wb3_NY.GDP.PCAP.PP.CD.json   GDP per capita, PPP, 2023-2025
  wb3_SP.DYN.LE00.IN.json      Life expectancy at birth, 2023-2025 (2025 not yet published)
  wb3_SP.POP.TOTL.json         Population, 2023-2025
  zh_countries.json            ISO2 -> Chinese names
  iso_regions.json             ISO3 -> region

Source API (refresh the snapshots with these, then rerun):
  https://api.worldbank.org/v2/country?format=json&per_page=400
  https://api.worldbank.org/v2/country/all/indicator/<INDICATOR>?date=2023:2025&format=json&per_page=2000
  https://raw.githubusercontent.com/umpirsky/country-list/master/data/zh_CN/country.json
  https://raw.githubusercontent.com/lukes/ISO-3166-Countries-with-Regional-Codes/master/all/all.json

The chart is not rebuilt here; run `python3 wealth/build_full.py` afterwards.
"""
import csv
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent


def load(name):
    return json.loads((ROOT / name).read_text(encoding='utf8'))


COUNTRIES = load('wb_countries.json')[1]
ZH = load('zh_countries.json')
ISO = {d['alpha-3']: d for d in load('iso_regions.json')}
INDICATORS = {
    'gdp': 'wb3_NY.GDP.PCAP.PP.CD.json',
    'le': 'wb3_SP.DYN.LE00.IN.json',
    'pop': 'wb3_SP.POP.TOTL.json',
}
IND = {}
for key, filename in INDICATORS.items():
    rows = load(filename)[1]
    values = {}
    for r in rows:
        if r['value'] is None:
            continue
        values.setdefault(r['countryiso3code'], {})[int(r['date'])] = float(r['value'])
    IND[key] = values


def latest(values):
    for year in (2025, 2024, 2023):
        if year in values:
            return values[year], year
    return None, None


def pop_cn(p):
    if p >= 1e8:
        return f'{p / 1e8:.2f}'.rstrip('0').rstrip('.') + '亿'
    if p >= 1e4:
        return f'{p / 1e4:.1f}'.rstrip('0').rstrip('.') + '万'
    return f'{p:,.0f}'


def group(region, wbregion):
    if region in ('Asia', 'Oceania'):
        return '亚洲/大洋洲'
    if region == 'Africa':
        return '非洲'
    if region == 'Europe':
        return '欧洲'
    if region == 'Americas':
        return '美洲'
    # Fallbacks for the few economies without an ISO region.
    if wbregion in ('Sub-Saharan Africa',):
        return '非洲'
    if wbregion in ('Latin America & Caribbean', 'North America'):
        return '美洲'
    if wbregion in ('Europe & Central Asia',):
        return '欧洲'
    if wbregion in ('South Asia', 'East Asia & Pacific',
                    'Middle East, North Africa, Afghanistan & Pakistan'):
        return '亚洲/大洋洲'
    return None


rows = []
missing = []
for c in COUNTRIES:
    if c['region']['id'] == 'NA':
        continue
    code = c['id']
    iso2 = c['iso2Code']
    en = c['name']
    gdp, gy = latest(IND['gdp'].get(code, {}))
    le, ly = latest(IND['le'].get(code, {}))
    pop, py = latest(IND['pop'].get(code, {}))
    name = '科索沃' if code == 'XKX' else (ZH.get(iso2) or en)
    region = ISO.get(code, {}).get('region') or ('Europe' if code == 'XKX' else c['region']['value'].strip())
    wbregion = c['region']['value'].strip()
    grp = group(region, wbregion)
    if None in (gdp, le, pop) or grp is None:
        reason = '缺人均收入（PPP）' if gdp is None else ('缺预期寿命或人口' if None in (le, pop) else '地区未知')
        missing.append({
            'name': name, 'code': code, 'region': region,
            'le': le, 'pop': pop, 'reason': reason,
        })
        continue
    note = f'{name}：人均收入 {gdp:,.0f} 美元，预期寿命 {le:.1f} 岁，人口 {pop_cn(pop)}'
    rows.append({
        'code': code, 'iso2': iso2, 'name': name, 'en': en,
        'region': region, 'wbregion': wbregion, 'grp': grp,
        'gdp': gdp, 'gy': gy, 'le': le, 'ly': ly, 'pop': int(pop), 'py': py,
        'note': note,
    })

rows.sort(key=lambda r: -r['pop'])
missing.sort(key=lambda r: r['name'])

# Readable table for people.
with (ROOT / 'world2025.csv').open('w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f)
    w.writerow(['名称', 'ISO3', '地区组', '人均收入PPP美元', '预期寿命岁', '人口', '收入年份', '寿命年份', '人口年份'])
    for r in rows:
        w.writerow([r['name'], r['code'], r['grp'], round(r['gdp'], 1), round(r['le'], 2),
                    r['pop'], r['gy'], r['ly'], r['py']])

# The merged working set, with source-year details.
with (ROOT / 'world2025.json').open('w', encoding='utf8') as f:
    json.dump([{k: r[k] for k in ('code', 'iso2', 'name', 'en', 'region', 'wbregion',
                                  'gdp', 'gy', 'le', 'ly', 'pop', 'py')} for r in rows],
              f, ensure_ascii=False, indent=1)

# The compact array that full.js draws.
chart_rows = [{
    'n': r['name'], 'c': r['grp'],
    'g': round(r['gdp'], 2), 'l': round(r['le'], 3), 'p': r['pop'], 'note': r['note'],
} for r in rows]
(ROOT / 'full_data.js').write_text(
    'const WHDATA = ' + json.dumps(chart_rows, ensure_ascii=False, separators=(',', ':')) + ';\n',
    encoding='utf8')

# The economies with missing income (or other gaps), so the footer can be checked.
with (ROOT / 'world2025_missing.csv').open('w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f)
    w.writerow(['名称', 'ISO3', '地区', '预期寿命岁', '人口', '说明'])
    for r in missing:
        w.writerow([r['name'], r['code'], r['region'],
                    '' if r['le'] is None else round(r['le'], 2),
                    '' if r['pop'] is None else int(r['pop']), r['reason']])

print(f'wrote world2025.csv / world2025.json ({len(rows)} economies)')
print(f'wrote full_data.js ({len(rows)} bubbles)')
print(f'wrote world2025_missing.csv ({len(missing)} economies)')
