"""Builds the ICONS 4 site into _site/, publishing only episodes whose release time has passed.

Run by .github/workflows/deploy.yml. Locally: python3 build.py [--now 2027-01-20T12:00:00-05:00]
"""
import datetime as dt
import html
import json
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
OUT = ROOT / "_site"
SITE = "https://classicalharlem.github.io/icons4"
GA = "G-E3E66WSSVF"

AUDIO = {
    1: "ICONS4-01-Our-Women-and-What-They-Think.m4a",
    2: "ICONS4-02-A-Lady-Emblazoned-in-Gold.m4a",
    3: "ICONS4-03-The-First-Lady-of-Negro-Empowerment.m4a",
    4: "ICONS4-04-When-They-Come-Knockin.m4a",
    5: "ICONS4-05-40-Days-on-135th-with-Babs.m4a",
}
TITLES = {
    1: "“Our Women & What They Think”: An Ode to Amy Jacques Garvey",
    2: "A Lady Emblazoned in Gold: Henrietta Vinton Davis",
    3: "The First Lady of {Negro} Empowerment: Elizabeth Hendrickson – “Fuck Landlords”",
    4: "When They Come Knockin’",
    5: "40 Days on 135th with Babs",
}


def nice_date(d):
    return d.strftime("%A, %B ") + str(d.day)


def head(title, desc, url, pageview=True, noindex=False):
    t, d = html.escape(title), html.escape(desc)
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{'<meta name="robots" content="noindex">' if noindex else ''}
<title>{t}</title>
<meta name="description" content="{d}">
<meta property="og:type" content="website">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:image" content="{SITE}/audio/ICONS4-cover-1400.jpg">
<meta property="og:url" content="{url}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{SITE}/audio/ICONS4-cover-1400.jpg">
<script async src="https://www.googletagmanager.com/gtag/js?id={GA}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','{GA}',{{send_page_view:{'true' if pageview else 'false'}}});</script>
"""


PAGE_CSS = """<style>
body{margin:0;background:#120909;color:#f4ede1;font-family:"Helvetica Neue",Arial,sans-serif}
.wrap{max-width:800px;margin:0 auto;padding:32px 20px 48px}
.brand{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#d9a43b;margin:0 0 8px}
h1{font-size:30px;line-height:1.15;margin:0 0 12px}
.lede{color:#cbbfae;font-size:16px;line-height:1.5;margin:0 0 24px}
a{color:#d9a43b}
.more{margin-top:20px;font-size:14px}
</style>"""

EMBED_CSS = "<style>html,body{margin:0;padding:0;background:transparent;font-family:\"Helvetica Neue\",Arial,sans-serif}</style>"

LEDE = ("A new audio play series from The Classical Theatre of Harlem and Venus Radio Theater: "
        "five original monologues by Harlem playwrights, celebrating immigrants who shaped Harlem.")


def status_script(released, dates, prefix):
    data = {n: {"released": n in released, "date": nice_date(dates[n])} for n in dates}
    return (f"<script>window.ICONS4_STATUS={json.dumps(data)};</script>\n"
            f'<script src="{prefix}icons4-player.js"></script>\n')


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")


def build_tree(out, released, dates, base_url, noindex):
    """One complete copy of the site: landing page, embed page, per-episode share pages."""
    (out / "audio").mkdir(parents=True, exist_ok=True)
    shutil.copy(SRC / "icons4-player.js", out / "icons4-player.js")
    shutil.copy(SRC / "audio" / "ICONS4-cover-1400.jpg", out / "audio" / "ICONS4-cover-1400.jpg")
    for n in released:
        shutil.copy(SRC / "audio" / AUDIO[n], out / "audio" / AUDIO[n])

    write(out / "index.html",
          head("ICONS 4: Significant Immigrants | The Classical Theatre of Harlem", LEDE, base_url + "/", noindex=noindex)
          + PAGE_CSS + "</head><body><div class=\"wrap\">"
          + "<p class=\"brand\">The Classical Theatre of Harlem</p><h1>ICONS 4: Significant Immigrants</h1>"
          + f"<p class=\"lede\">{html.escape(LEDE)}</p>"
          + "<div class=\"icons4-player\" data-ep=\"all\"></div>"
          + "</div>" + status_script(released, dates, "") + "</body></html>\n")

    write(out / "embed" / "index.html",
          head("ICONS 4 | The Classical Theatre of Harlem", LEDE, base_url + "/embed/", pageview=False, noindex=True)
          + EMBED_CSS + "</head><body><div class=\"icons4-player\" id=\"p\" data-ep=\"all\"></div>"
          + "<script>var e=new URLSearchParams(location.search).get('ep');if(e&&/^[1-5]$/.test(e))document.getElementById('p').setAttribute('data-ep',e);</script>"
          + status_script(released, dates, "../") + "</body></html>\n")

    for n in dates:
        title = f"Episode {n}: {TITLES[n]} | ICONS 4"
        desc = LEDE if n in released else f"Coming {nice_date(dates[n])}. " + LEDE
        write(out / "ep" / str(n) / "index.html",
              head(title, desc, f"{base_url}/ep/{n}/", noindex=noindex)
              + PAGE_CSS + "</head><body><div class=\"wrap\">"
              + f"<p class=\"brand\">The Classical Theatre of Harlem · ICONS 4: Significant Immigrants · Episode {n}</p>"
              + f"<div class=\"icons4-player\" data-ep=\"{n}\"></div>"
              + "<p class=\"more\"><a href=\"../../\">All ICONS 4 episodes</a> · <a href=\"https://www.cthnyc.org\">cthnyc.org</a></p>"
              + "</div>" + status_script(released, dates, "../../") + "</body></html>\n")


def main():
    now = dt.datetime.now(dt.timezone.utc)
    if "--now" in sys.argv:
        now = dt.datetime.fromisoformat(sys.argv[sys.argv.index("--now") + 1])
    sched = json.loads((ROOT / "schedule.json").read_text())
    dates = {e["n"]: dt.datetime.fromisoformat(e["release"]) for e in sched["episodes"]}
    released = sorted(n for n, d in dates.items() if d <= now)

    if OUT.exists():
        shutil.rmtree(OUT)
    build_tree(OUT, released, dates, SITE, noindex=False)
    # Unlisted preview with every episode, for the team and press partners before release.
    build_tree(OUT / sched["preview_path"], sorted(dates), dates, f"{SITE}/{sched['preview_path']}", noindex=True)
    write(OUT / "robots.txt", f"User-agent: *\nDisallow: /{sched['preview_path']}/\nDisallow: /embed/\n")
    write(OUT / ".nojekyll", "")
    print(f"Built at {now.isoformat()}: public episodes {released or 'none'}")


if __name__ == "__main__":
    main()
