"""Build the calendar and its accessible daily ledger from the same public snapshot."""
import json
import hashlib
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from collections import Counter
from itertools import groupby
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
COLORS = ['#28282c','#77212d','#bd2e39','#ff493a','#ffd9ae']
IST = timezone(timedelta(hours=5, minutes=30))


def calendar(data):
    dates = [(date.fromisoformat(i['date']), i['count']) for i in data['days']]
    if len(dates) < 365 or any(type(n) is not int or n < 0 for _, n in dates):
        raise ValueError('Need at least 365 valid daily counts')
    if any((b[0] - a[0]).days != 1 for a,b in zip(dates,dates[1:])):
        raise ValueError('Calendar has gaps or duplicate days')
    return dates[-365:]


def build(data):
    days = calendar(data)
    start, end = days[0][0], days[-1][0]
    stamp = datetime.fromisoformat(data['fetched_at'].replace('Z','+00:00')).astimezone(IST)
    total = sum(n for _, n in days)
    active = sum(n > 0 for _,n in days)
    best_day, peak = max(days, key=lambda d:d[1])
    streak = longest = 0
    weekdays = Counter()
    for d, n in days:
        weekdays[d.weekday()] += n
        streak = streak+1 if n else 0
        longest = max(streak,longest)
    week = [sum(n for _,n in days[-7:]),sum(n for _,n in days[-14:-7])]
    months = [(k,list(v)) for k,v in groupby(days,lambda item:item[0].strftime('%B %Y'))]
    offset = (start.weekday()+1)%7
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" width="960" height="1220" viewBox="0 0 960 1220">',
           f'<title>{total} GitHub contributions on {active} days</title>',
           '<desc>Each square is a day. Weeks run from Sunday to Saturday, left to right, continuing below.</desc>',
           '<rect width="960" height="1220" fill="#050505"/>']
    def text(x,y,t,size=29,c='#eeeeef',font='monospace',a='start'):
        svg.append(f'<text x="{x}" y="{y}" font-family="{font}" font-size="{size}" fill="{c}" text-anchor="{a}">{t}</text>')
    def box(x,y,w,h,c,r=0):
        svg.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}" rx="{r}"/>')
    text(44,64,'GITHUB     /     365 DAYS',29,'#ff584d')
    text(914,64,f'{start:%d %b %y} – {end:%d %b %y}',26,a='end')
    text(38,187,f'{total:,}',110,'white','Georgia,serif')
    text(45,238,'CONTRIBUTIONS')
    text(560,176,str(active),76,'white','Georgia,serif')
    text(563,234,'ACTIVE DAYS')
    for panel in range(2):
        top=346+panel*314
        for row,l in [(0,'Su'),(2,'Tu'),(4,'Th'),(6,'Sa')]:
            text(34,top+row*30+22,l,23,'#bbb')
        last=-100
        for col in range(27 if panel==0 else 26):
            first = start + timedelta(days=(panel*27+col)*7-offset)
            x=99+col*31
            if ((col==0 and first.day<19) or first.day<=7) and col-last>=3 and col<26:
                text(x,top-21,max(start,first).strftime('%b'),26)
                last=col
            for r in range(7):
                day = first + timedelta(days=r)
                if not start<=day<=end:
                    continue
                n=days[(day-start).days][1]
                color=COLORS[sum(n>=x for x in (1,5,10,20))]
                svg.append(f'<rect x="{x}" y="{top+r*30}" width="26" height="25" rx="5" fill="{color}"><title>{day} · {n}</title></rect>')
    for i,l in enumerate(['0','1–4','5–9','10–19','20+']):
        box(60+174*i,918,25,25,COLORS[i],5)
        text(99+174*i,941,l,26)
    box(45,983,870,2,'#484849')
    for i,(k,v) in enumerate([('LAST 7 DAYS',week[0]),('STREAK',streak),('BEST STREAK',longest)]):
        x=181+i*300
        text(x,1063,str(v),65,'white','Georgia,serif','middle')
        text(x,1109,k,25,'#ccc','monospace','middle')
    text(480,1183,f'UPDATED  /  {stamp:%d %b %Y  %H:%M} IST',26,'#bbb','monospace','middle')
    svg.append('</svg>')
    page=['# GitHub activity',f'Public GitHub calendar from **{start:%d %b %Y}** through **{end:%d %b %Y}**. Fetched {stamp:%d %b %Y at %H:%M} IST. The last day may be incomplete.','[Profile](https://github.com/Udaykiranjammula-alpha) · [Source calendar](https://github.com/users/Udaykiranjammula-alpha/contributions) · [Daily data](data/contributions.json)','![Rolling 365-day contribution heatmap](https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/activity.png)','## At a glance',f'**{total:,} contributions** across **{active} active days**. The streak ending on the final calendar date is **{streak} days**. The longest streak within the window is **{longest} days**.',f'The last seven calendar days recorded **{week[0]}** contributions, compared with **{week[1]}** over the preceding seven.']
    if peak:
        page.append(f'Highest daily count: **{peak}** on {best_day:%d %B %Y}. In a tie, the earliest day is shown.')
    page.extend(['## Monthly totals','The first and last months include only days inside this window.','Month | Contributions | Active days | Peak day count\n---|---:|---:|---:\n'+'\n'.join(f'{k} | {sum(n for _,n in v)} | {sum(n>0 for _,n in v)} / {len(v)} | {max(n for _,n in v)}' for k,v in reversed(months))])
    page.extend(['## Contributions by weekday','Day | Contributions\n---|---:\n'+'\n'.join(f'{k} | {weekdays[i]}' for i,k in enumerate('Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split())),'## Daily counts','Each cell shows the contribution count for that date. A dash indicates a date outside the reporting window.'])
    counts=dict(days)
    rows=[]
    for i in range(53):
        first=start+timedelta(days=i*7-offset)
        rows.append(f'{first:%d %b %y} | '+' | '.join(str(counts.get(first+timedelta(days=k),'–')) for k in range(7)))
    page.append('Week starting | Su | Mo | Tu | We | Th | Fr | Sa\n---|---:|---:|---:|---:|---:|---:|---:\n'+'\n'.join(rows[::-1]))
    output=''.join(svg)+'\n'
    ElementTree.fromstring(output)
    return output,'\n\n'.join(page)+'\n'


def orbit_name(data):
    series = [(d.isoformat(), n) for d, n in calendar(data)[-90:]]
    key = hashlib.sha256(json.dumps(series).encode()).hexdigest()[:16]
    return f"orbit-{key}.gif"


def mobile_summary(data):
    days = calendar(data)
    stamp = datetime.fromisoformat(data['fetched_at'].replace('Z','+00:00')).astimezone(IST)
    current = longest = 0
    for _, count in days:
        current = current+1 if count else 0
        longest = max(current, longest)
    peak, value = max(days, key=lambda pair:pair[1])
    raw = 'https://cdn.jsdelivr.net/gh/Udaykiranjammula-alpha/Udaykiranjammula-alpha@main/mobile/'
    version = stamp.strftime('%Y%m%d%H%M')
    last = days[-1][0]
    rows = []
    for i in range(4):
        chunk = days[-28:][7*i:7*i+7]
        marks = ''.join('·░▒▓█'[sum(n>=x for x in (1,5,10,20))] for _,n in chunk)
        rows.append(f"{chunk[0][0]:%d %b} | `{marks}` | {sum(n for _,n in chunk)}")
    return '\n'.join([
        f"**{sum(n for _,n in days):,} contributions** · **{current}-day streak**",
        '',
        '### Last four weeks', '',
        'From | 7 days | Total', '---|---|---:', *rows, '',
        'One square per day, left to right. `·` 0 · `░` 1–4 · `▒` 5–9 · `▓` 10–19 · `█` 20+',
        '', '[Open the full 365-day heatmap](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/mobile/activity.png)', '',
        f"![365-day contribution heatmap]({raw}activity.png?v={version})",
        '',
        "Last 365 days | Count", "---|---:",
        f"Active days | {sum(n>0 for _,n in days)}",
        f"Longest streak | {longest} days",
        f"Highest day · {peak:%d %b} | {value}",
        f"Last 7 days | {sum(n for _,n in days[-7:])}",
        f"Previous 7 days | {sum(n for _,n in days[-14:-7])}",
        f"Last 30 days | {sum(n for _,n in days[-30:])}",
        f"{last:%B} so far | {sum(n for d,n in days if d.month==last.month and d.year==last.year)}",
        '', '### Last 90 days','', '[Open the 90-day chart](https://github.com/Udaykiranjammula-alpha/Udaykiranjammula-alpha/blob/main/mobile/orbit.png)', '',
        f"![A light traces 90 daily contributions clockwise from the top]({raw}{orbit_name(data)})",
        '',
        f"**{sum(n for _,n in days[-90:])} contributions** on **{sum(n>0 for _,n in days[-90:])} days**. Longer rays represent more activity.",
        '',
        f"Updated {stamp:%d %b %Y at %H:%M} IST. Checked hourly. The latest day may be incomplete."
    ])


def headline(data):
    days = calendar(data)
    stamp = datetime.fromisoformat(data['fetched_at'].replace('Z','+00:00')).astimezone(IST)
    year = sum(n for _, n in days)
    week = sum(n for _, n in days[-7:])
    active = sum(n > 0 for _, n in days[-7:])
    return (f'**{year:,} contributions** in 365 days · '
            f'[{week:,} in the last 7 days](#twelve-weeks-of-code) · '
            f'{active}/7 days active\n\n'
            f'*Snapshot {stamp:%d %b, %H:%M} IST · [GitHub calendar](https://github.com/Udaykiranjammula-alpha#js-contribution-activity-description)*')


def pulse(data):
    days = calendar(data)[-84:]
    stamp = datetime.fromisoformat(data['fetched_at'].replace('Z','+00:00')).astimezone(IST)
    total = lambda span: sum(n for _, n in span)
    weeks = [days[i:i+7] for i in range(0, 84, 7)]
    best = max(weeks, key=total)
    repo = 'Udaykiranjammula-alpha/Udaykiranjammula-alpha'
    return '\n\n'.join([
        f"**{total(days):,} contributions** across **{sum(n>0 for _,n in days)} active days** · [Full year](#github-activity)",
        f"![Each column shows seven days of GitHub contributions, starting with the oldest on the left](https://cdn.jsdelivr.net/gh/{repo}@main/motion/weeks.gif?v={stamp:%Y%m%d%H%M})",
        f"**Last 7 days** · {total(weeks[-1])} contributions, compared with {total(weeks[-2])} the week before. "
        f"The busiest column was **{best[0][0]:%d %b} – {best[-1][0]:%d %b}** with **{total(best)}**.",
        f"[Open animation](https://github.com/{repo}/blob/main/motion/weeks.gif) · [Daily counts](https://github.com/{repo}/blob/main/ACTIVITY.md) · Snapshot {stamp:%d %b, %H:%M} IST. Checked hourly. Today is partial."
    ])


def update_readme(data):
    path = ROOT/'README.md'
    text = path.read_text(encoding='utf8')
    for key, render in [('headline', headline), ('pulse', pulse), ('activity', mobile_summary)]:
        start, end = f'<!-- {key}:start -->', f'<!-- {key}:end -->'
        before, block = text.split(start)
        _, after = block.split(end)
        text = before + start + '\n' + render(data) + '\n' + end + after
    path.write_text(text, encoding='utf8')


if __name__ == '__main__':
    chart, report=build(json.loads((ROOT/'data/contributions.json').read_text()))
    (ROOT/'assets/activity.svg').write_text(chart,encoding='utf8')
    (ROOT/'ACTIVITY.md').write_text(report,encoding='utf8')
    update_readme(json.loads((ROOT/'data/contributions.json').read_text()))
