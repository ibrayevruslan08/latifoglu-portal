#!/usr/bin/env python3
"""Builds data.js for the Latifoğlu Development agent portal.

Sources (copied into ../src from the developer's Google Drive, folder "Latifoglu Development Projects"):
  lilium.xlsm      Lilium Park/Price and Availability list/Lilium Park Price List.xlsm   (sheet "Lilium Park", 26.11.2026)
  luna.xlsx        Luna/Price and Availability list/Luna Price List.xlsx                 (15.10.2026)
  lifesquare.xlsx  Life Square/Price and Availability List/Life Square Price List.xlsx   (22.05.2024)
Run: python3 build/build_data.py  (writes ../data.js)
"""
import json, os, re
import openpyxl

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'src')
OUT = os.path.join(HERE, '..', 'data.js')
ST = {'available': 'a', 'reserved': 'r', 'reserverd': 'r', 'sold': 's'}


def num(v):
    if isinstance(v, (int, float)):
        return round(float(v), 2)
    v = str(v or '').strip().replace(',', '.')
    return float(v) if re.match(r'^\d+(\.\d+)?$', v) else None


def status(v):
    return ST[str(v).strip().lower()]


def price(v):
    return float(v) if isinstance(v, (int, float)) and v > 0 else None


# ---------------------------------------------------------------- Lilium Park
LP_TYPE = {'Studio': ('st', 'Студия'), '1+1': ('11', '1+1'), '1+1 Loft': ('11l', '1+1'), '2+1 Loft': ('21l', '2+1')}


def lilium():
    ws = openpyxl.load_workbook(os.path.join(SRC, 'lilium.xlsm'), data_only=True)['Lilium Park']
    units = []
    for r in ws.iter_rows(values_only=True):
        r = list(r)
        while r and r[0] is None:
            r = r[1:]
        if len(r) < 11 or not isinstance(r[1], int) or str(r[0]) not in 'ABCDEFGHIJKL':
            continue
        b, no, typ, fl, inside, cov, unc, garden, tot, st, pr = r[:11]
        t, rooms = LP_TYPE[typ.strip()]
        ground = str(fl).strip().lower() == 'ground'
        units.append(dict(
            id=f'{b}{no}', label=f'{b}-{no}', blk=b, t=t, rooms=rooms, fl=0 if ground else 1,
            floor='Земля, свой сад' if ground else '1-й этаж, лофт с террасой на крыше',
            net=num(inside), ter=round((num(cov) or 0) + (num(unc) or 0), 2) or None,
            land=num(garden) if ground else None, roof=None if ground else num(garden),
            gross=num(tot), price=price(pr), st=status(st)))
    return units


# ---------------------------------------------------------------- Luna
def luna():
    ws = openpyxl.load_workbook(os.path.join(SRC, 'luna.xlsx'), data_only=True).worksheets[0]
    units = []
    for r in ws.iter_rows(min_row=4, values_only=True):
        no = str(r[1] or '').strip()
        if not re.match(r'^[ABC]\d\d$', no):
            continue
        area = str(r[3]).replace(',', '.')
        parts = [float(x) for x in re.findall(r'\d+(?:\.\d+)?', area)]
        net, ter = parts[0], (parts[1] if len(parts) > 1 else None)
        first = no[1] == '1'
        rooms = str(r[2]).strip()
        t = '11' if rooms == '1+1' else ('95' if net >= 100 else '85')
        out = []
        if no[0] == 'A':
            out.append('Вид на море')
            if not first:
                out.append('частный бассейн — опция')
        units.append(dict(
            id=no, label=no, blk=no[0], t=t, rooms=rooms, fl=1 if first else 0,
            floor='1-й этаж, терраса' if first else 'Земля, свой сад',
            net=net, ter=ter, gross=round(net + ter, 2) if ter else None, out=', '.join(out),
            price=price(r[5]), st=status(r[4])))
    return units


# ---------------------------------------------------------------- Life Square
def lifesquare():
    ws = openpyxl.load_workbook(os.path.join(SRC, 'lifesquare.xlsx'), data_only=True).worksheets[0]
    units, fl = [], 0
    for r in ws.iter_rows(min_row=4, values_only=True):
        f = str(r[0] or '').strip().upper()
        if f:
            fl = 0 if f.startswith('GROUND') else 3 if 'PENT' in f else int(re.sub(r'\D', '', f) or 0)
        no = str(r[1] or '').strip()
        if not re.match(r'^[ABCD]\d\d$', no):
            continue
        rooms = str(r[2]).strip()
        ph = fl == 3
        units.append(dict(
            id=no, label=no, blk=no[0], t='ph' if ph else ('11' if rooms == '1+1' else '21'), rooms=rooms, fl=fl,
            floor='Пентхаус, 3-й этаж' if ph else ('Земля' if fl == 0 else f'{fl}-й этаж'),
            net=num(r[3]), price=price(r[5]), st=status(r[4])))
    return units


def main():
    data = {'lp': lilium(), 'lu': luna(), 'ls': lifesquare()}
    tpl = open(os.path.join(HERE, 'data.tpl.js'), encoding='utf8').read()
    for k, v in data.items():
        tpl = tpl.replace('/*UNITS:' + k + '*/[]', json.dumps(v, ensure_ascii=False, separators=(',', ':')).replace('},{', '},\n    {'))
    open(OUT, 'w', encoding='utf8').write(tpl)
    for k, v in data.items():
        print(k, len(v), {s: sum(1 for u in v if u['st'] == s) for s in 'ars'})


if __name__ == '__main__':
    main()
