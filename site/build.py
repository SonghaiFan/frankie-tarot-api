#!/usr/bin/env python3
"""Build the independent Aura introduction. No app build, environment or live API needed."""
import argparse, html, json, shutil
from pathlib import Path

H = html.escape


def build(repo, out):
    cfg = json.loads((repo / 'site/project.json').read_text())
    content = json.loads((repo / 'site/content.json').read_text())
    out.mkdir(parents=True, exist_ok=True)
    media = out / 'media'
    media.mkdir(exist_ok=True)
    shutil.copy(repo / 'site/style.css', out / 'style.css')
    for src, dest in [
        ('docs/readme/assets/frankie.svg', 'signature.svg'),
        ('docs/readme/banner.png', 'banner.png'),
        ('docs/readme/assets/fool.webp', 'fool.webp'),
        ('docs/readme/assets/star.webp', 'star.webp'),
    ]:
        shutil.copy(repo / src, media / dest)
    shots = ['home-current.png', 'spreads-current.png', 'picking-current.png', 'library-current.png']
    for n in shots:
        shutil.copy(repo / 'site/assets' / n, media / n)
    shutil.copy(repo / 'site/assets/demo.gif', media / 'demo.gif')
    (out / '.nojekyll').touch()

    for lang, c in content.items():
        zh = lang == 'zh'
        locale = 'zh-CN' if zh else 'en'
        pre = '../' if zh else './'
        dest = out / 'zh' if zh else out
        dest.mkdir(exist_ok=True)

        panel_items = lambda xs: ''.join(
            f'<li><h3>{H(title)}</h3><p>{H(desc)}</p></li>' for title, desc in xs
        )
        deck_items = ''.join(
            f'<li><strong>{H(name)}</strong><span>{H(desc)}</span></li>'
            for name, desc in c['decks_items']
        )
        gallery = ''.join(
            f'<figure><a href="{pre}media/{n}"><img src="{pre}media/{n}" alt="{H(cap)}" width="1468" height="1247" loading="lazy"></a><figcaption>{H(cap)}</figcaption></figure>'
            for n, cap in zip(shots, c['captions'])
        )
        en_current = ' aria-current="page"' if not zh else ''
        zh_current = ' aria-current="page"' if zh else ''
        nav_links = (
            f'<a href="#ai">{H(c["nav"][0])}</a>'
            f'<a href="#decks">{H(c["nav"][1])}</a>'
            f'<a href="#api">{H(c["nav"][2])}</a>'
            f'<a href="#screens">{H(c["nav"][3])}</a>'
            f'<a href="{pre}" lang="en"{en_current}>EN</a>'
            f'<a href="{pre}zh/" lang="zh-CN"{zh_current}>中文</a>'
        )
        title = c['title']
        body = f'''<!doctype html><html lang="{locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{H(title)}</title><meta name="description" content="{H(c['intro'])}"><meta name="theme-color" content="#030308"><link rel="stylesheet" href="{pre}style.css"><link rel="canonical" href="{cfg['pages_url']+('zh/' if zh else '')}"><link rel="alternate" hreflang="en" href="{cfg['pages_url']}"><link rel="alternate" hreflang="zh-CN" href="{cfg['pages_url']}zh/"><meta property="og:type" content="website"><meta property="og:url" content="{cfg['pages_url']+('zh/' if zh else '')}"><meta property="og:title" content="Frankie Tarot"><meta property="og:description" content="{H(c['intro'])}"><meta property="og:image" content="{cfg['pages_url']}media/banner.png"></head><body>
<a class="skip" href="#main">{H(c['skip'])}</a><header class="shell"><a class="brand" href="{pre}"><img src="{pre}media/signature.svg" alt="Frankie" width="96" height="40"><span>TAROT</span></a><nav aria-label="{'页面导航' if zh else 'Page navigation'}">{nav_links}</nav></header>
<main id="main" class="shell">
<section class="hero"><div><p class="eyebrow">AURA / TAROT</p><h1>{H(c['headline']).replace(chr(10),'<br>')}</h1><p class="lead">{H(c['intro'])}</p><a class="button" href="{cfg['app_url']}">{H(c['open'])} ↗</a></div><figure class="hero-screen"><img src="{pre}media/home-current.png" alt="{H(c['captions'][0])}" width="1468" height="1247" fetchpriority="high"></figure></section>
<section class="section spotlight" id="ai"><div><p class="eyebrow">{H(c['ai_eyebrow'])}</p><h2>{H(c['ai_title'])}</h2><p class="lead">{H(c['ai_lead'])}</p><p class="detail">{H(c['ai_detail'])}</p></div><div class="panel"><ul class="panel-list">{panel_items(c['ai_points'])}</ul></div></section>
<section class="section library" id="decks"><div><p class="eyebrow">{H(c['decks_eyebrow'])}</p><h2>{H(c['decks_title'])}</h2><p class="lead">{H(c['decks_lead'])}</p><ul class="deck-list">{deck_items}</ul><p class="detail">{H(c['spreads_note'])}</p><p class="small">{H(c['art_note'])}</p></div><div class="art"><img src="{pre}media/fool.webp" alt="{'迷幻极光的愚人牌' if zh else 'Dreamy Aura Fool card'}" width="700" height="1200" loading="lazy"><img src="{pre}media/star.webp" alt="{'迷幻极光的星星牌' if zh else 'Dreamy Aura Star card'}" width="700" height="1200" loading="lazy"></div></section>
<section class="section companion" id="api"><div><p class="eyebrow">{H(c['api_eyebrow'])}</p><h2>{H(c['api_title'])}</h2><p class="lead">{H(c['api_lead'])}</p><div class="action-row"><a class="button secondary" href="{H(c['api_overview_url'])}">{H(c['api_overview_label'])} ↗</a><a class="text-link" href="{H(c['api_repo_url'])}">{H(c['api_repo_label'])} ↗</a></div></div><div class="panel"><ul class="panel-list">{panel_items(c['api_points'])}</ul></div></section>
<section class="section" id="screens"><p class="eyebrow">{H(c['gallery_eyebrow'])}</p><h2>{H(c['gallery_title'])}</h2><div class="gallery">{gallery}</div><details><summary>{H(c['walkthrough'])}</summary><img src="{pre}media/demo.gif" alt="{H(c['walkthrough_alt'])}" loading="lazy"></details></section>
</main><footer class="shell"><span>{H(c['footer'])}</span><a href="https://github.com/{cfg['repository']}">{H(c['source'])} ↗</a></footer></body></html>'''
        (dest / 'index.html').write_text(body)
    print(out)


def _sync_brand_assets(repo, out):
    import shutil, re
    public = repo / "public"
    for filename in ["favicon.svg", "apple-touch-icon.png", "frankie-tarot-lockup.svg", "frankie-tarot-lockup-dark.svg"]:
        shutil.copyfile(public / filename, out / filename)
    for page in out.rglob("*.html"):
        prefix = "../" * (len(page.relative_to(out).parts) - 1)
        content = page.read_text()
        content = re.sub(r'<link[^>]+rel=["\'](?:icon|apple-touch-icon)["\'][^>]*>', '', content)
        links = f'<link rel="icon" type="image/svg+xml" href="{prefix}favicon.svg"><link rel="apple-touch-icon" href="{prefix}apple-touch-icon.png">'
        content = content.replace("</head>", links + "</head>")
        page.write_text(content)


_build_content = build
def build(repo, out):
    _build_content(repo, out)
    _sync_brand_assets(repo, out)


def _add_family_navigation(repo, out):
    import shutil
    series = out / "series"
    series.mkdir(exist_ok=True)
    for icon in (repo / ".github/brand/series").glob("*.svg"):
        shutil.copyfile(icon, series / icon.name)
    for page in out.rglob("*.html"):
        prefix = "../" * (len(page.relative_to(out).parts) - 1)
        nav = '<nav aria-label="Frankie projects" style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px;padding:28px 20px;max-width:100%;border-top:1px solid #8883"><a href="https://songhaifan.github.io/frankie-brain/" title="Frankie Brain" style="display:inline-flex;padding:6px"><img src="{prefix}series/brain.svg" width="28" height="28" alt="Frankie Brain" style="object-fit:contain;border:0;max-width:none"></a><a href="https://songhaifan.github.io/frankie-cards/" title="Frankie Cards" style="display:inline-flex;padding:6px"><img src="{prefix}series/cards.svg" width="28" height="28" alt="Frankie Cards" style="object-fit:contain;border:0;max-width:none"></a><a href="https://songhaifan.github.io/frankie-dictionary/" title="Blue Dictionary" style="display:inline-flex;padding:6px"><img src="{prefix}series/dictionary.svg" width="28" height="28" alt="Blue Dictionary" style="object-fit:contain;border:0;max-width:none"></a><a href="https://songhaifan.github.io/frankie-generative-art/" title="Frankie Generative Art Gallery" style="display:inline-flex;padding:6px"><img src="{prefix}series/generative-art.svg" width="28" height="28" alt="Frankie Generative Art Gallery" style="object-fit:contain;border:0;max-width:none"></a><a href="https://songhaifan.github.io/frankie-goal/" title="Frankie Goal" style="display:inline-flex;padding:6px"><img src="{prefix}series/goal.svg" width="28" height="28" alt="Frankie Goal" style="object-fit:contain;border:0;max-width:none"></a><a href="https://songhaifan.github.io/frankie-guitar/" title="Frankie Guitar" style="display:inline-flex;padding:6px"><img src="{prefix}series/guitar.svg" width="28" height="28" alt="Frankie Guitar" style="object-fit:contain;border:0;max-width:none"></a><a href="https://songhaifan.github.io/frankie-list/" title="Frank’s Life List" style="display:inline-flex;padding:6px"><img src="{prefix}series/list.svg" width="28" height="28" alt="Frank’s Life List" style="object-fit:contain;border:0;max-width:none"></a><a href="https://songhaifan.github.io/frankie-mbti/" title="Frankie MBTI" style="display:inline-flex;padding:6px"><img src="{prefix}series/mbti.svg" width="28" height="28" alt="Frankie MBTI" style="object-fit:contain;border:0;max-width:none"></a><a href="https://songhaifan.github.io/frankie-onitama/" title="Frankie Onitama" style="display:inline-flex;padding:6px"><img src="{prefix}series/onitama.svg" width="28" height="28" alt="Frankie Onitama" style="object-fit:contain;border:0;max-width:none"></a><a href="https://songhaifan.github.io/frankie-poker/" title="Frankie Poker" style="display:inline-flex;padding:6px"><img src="{prefix}series/poker.svg" width="28" height="28" alt="Frankie Poker" style="object-fit:contain;border:0;max-width:none"></a><a href="https://songhaifan.github.io/frankie-stocks/" title="Frankie Stocks" style="display:inline-flex;padding:6px"><img src="{prefix}series/stocks.svg" width="28" height="28" alt="Frankie Stocks" style="object-fit:contain;border:0;max-width:none"></a><a href="https://songhaifan.github.io/frankie-tarot-api/" title="Frankie Tarot API" style="display:inline-flex;padding:6px"><img src="{prefix}series/tarot-api.svg" width="28" height="28" alt="Frankie Tarot API" style="object-fit:contain;border:0;max-width:none"></a><a href="https://songhaifan.github.io/frankie-werewolf/" title="Werewolf Local" style="display:inline-flex;padding:6px"><img src="{prefix}series/werewolf.svg" width="28" height="28" alt="Werewolf Local" style="object-fit:contain;border:0;max-width:none"></a></nav>'
        nav = nav.replace("{prefix}", prefix)
        content = page.read_text().replace("</body>", nav + "</body>")
        page.write_text(content)


_build_native_intro = build
def build(repo, out):
    _build_native_intro(repo, out)
    _add_family_navigation(repo, out)

# Compose the researched editorial page after metadata and approved brand assembly.
from landing import redesign
_build_before_redesign = build
def build(repo, out):
    _build_before_redesign(repo, out)
    redesign(repo, out)

if __name__=='__main__':
 ap=argparse.ArgumentParser();ap.add_argument('--out',default='_site');a=ap.parse_args();build(Path(__file__).resolve().parents[1],Path(a.out).resolve())
