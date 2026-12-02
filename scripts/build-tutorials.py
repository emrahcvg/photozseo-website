#!/usr/bin/env python3
"""Eğitim videolarını siteye hazırlar.

Kaynak: ~/Desktop/photozseo-brag/tutorials/NN-*/ (brag.mp4, brag.jpg, seo/<dil>.json + .srt)
Çıktı : src/data/tutorials.json + public/img/tutorials/<slug>/*.{webp,jpg}

Kullanım: python3 scripts/build-tutorials.py [kaynak_klasör]
"""
import json, os, re, subprocess, sys, tempfile
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.expanduser(sys.argv[1] if len(sys.argv) > 1 else '~/Desktop/photozseo-brag/tutorials')
LANGS = ['en', 'tr', 'de', 'es', 'fr', 'it', 'pt', 'pl', 'ja', 'ko', 'zh', 'ar', 'hi', 'fa', 'ur']
NO_SPACE = {'ja', 'zh'}
UPLOAD_DATE = '2026-12-02'

VIDEOS = [  # (klasör, url slug, YouTube ID)
    ('01-projects-home', 'projects-home-screen', 'grplApMcDtU'),
    ('02-inside-a-project', 'product-project-photos-seo', 'XbcCxmiwcbo'),
    ('03-background-removal', 'remove-product-photo-background', 'B90phLjnDZo'),
    ('04-stories', 'product-stories-whatsapp-instagram', '9N_vfYQiZ7k'),
    ('05-quotes-b2b', 'b2b-quotes-proforma-invoices', 'IEJ1hioBUg4'),
    ('06-export', 'export-listings-amazon-shopify-ebay', 'VJc6AK0G11g'),
    ('07-labels', 'print-barcode-labels-avery', '4Ff1J5ePG9s'),
    ('08-settings-capture-publish', 'settings-camera-ai-shopify', 'Ip6FtI_lET0'),
    ('09-settings-business-data', 'settings-business-profile-data', 'vinQIytW5xo'),
]

CH_RE = re.compile(r'^(\d+):(\d{2})\s+(.+)$')
TC_RE = re.compile(r'(\d+):(\d+):(\d+)[,.](\d+)')


def secs(tc):
    h, m, s, ms = map(int, TC_RE.match(tc).groups())
    return h * 3600 + m * 60 + s + ms / 1000


def parse_srt(path):
    cues = []
    for block in re.split(r'\n\s*\n', open(path, encoding='utf-8').read().strip()):
        lines = block.strip().splitlines()
        if len(lines) >= 3 and '-->' in lines[1]:
            cues.append((secs(lines[1].split('-->')[0].strip()), lines[2:]))
    return cues


def short_title(t):
    parts = re.split(r'[:：]\s*', t, maxsplit=1)
    return parts[1].strip() if len(parts) == 2 else t


def duration(mp4):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4],
                         capture_output=True, text=True).stdout
    return round(float(out))


def frame(mp4, t, dest, w=1280, q=80):
    with tempfile.NamedTemporaryFile(suffix='.png') as tmp:
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{t:.2f}', '-i', mp4, '-frames:v', '1', tmp.name], check=True)
        im = Image.open(tmp.name).convert('RGB')
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        im.save(dest, 'WEBP', quality=q, method=6)


def crop(src, box, size, dest, fmt='JPEG'):
    im = Image.open(src).convert('RGB').crop(box).resize(size, Image.LANCZOS)
    im.save(dest, fmt, quality=82, optimize=True)


data = []
for n, (folder, slug, yt) in enumerate(VIDEOS, 1):
    d = os.path.join(SRC, folder)
    mp4, poster = os.path.join(d, 'brag.mp4'), os.path.join(d, 'brag.jpg')
    dur = duration(mp4)
    out_dir = os.path.join(ROOT, 'public', 'img', 'tutorials', slug)
    os.makedirs(out_dir, exist_ok=True)

    # Kapaklar: Google birden çok en-boy oranı öneriyor; OG 1200x630.
    crop(poster, (0, 0, 1920, 1080), (1280, 720), os.path.join(out_dir, 'cover-16x9.jpg'))
    crop(poster, (240, 0, 1680, 1080), (960, 720), os.path.join(out_dir, 'cover-4x3.jpg'))
    crop(poster, (200, 0, 1280, 1080), (720, 720), os.path.join(out_dir, 'cover-1x1.jpg'))
    crop(poster, (0, 22, 1920, 1030), (1200, 630), os.path.join(out_dir, 'og.jpg'))
    crop(poster, (0, 0, 1920, 1080), (1280, 720), os.path.join(out_dir, 'cover.webp'), 'WEBP')

    i18n, chapters = {}, None
    for lang in LANGS:
        meta = json.load(open(os.path.join(d, 'seo', f'{lang}.json'), encoding='utf-8'))
        desc = meta['description']
        chs = [(int(m) * 60 + int(s), label.strip()) for m, s, label in
               (CH_RE.match(l.strip()).groups() for l in desc.splitlines() if CH_RE.match(l.strip()))]
        if chapters is None:
            chapters = [t for t, _ in chs]
        if [t for t, _ in chs] != chapters:
            sys.exit(f'{folder}/{lang}: bölüm zamanları EN ile farklı')
        bounds = chapters[1:] + [dur]
        paras = [[] for _ in chapters]
        for start, lines in parse_srt(os.path.join(d, 'seo', f'{lang}.srt')):
            idx = max(i for i, t in enumerate(chapters) if t <= start + 0.01)
            paras[idx].append(('' if lang in NO_SPACE else ' ').join(x.strip() for x in lines))
        sep = '' if lang in NO_SPACE else ' '
        i18n[lang] = {
            'title': short_title(meta['title']),
            'fullTitle': meta['title'],
            'summary': desc.split('\n\n')[0].strip(),
            'chapters': [label for _, label in chs],
            'transcript': [sep.join(p).strip() for p in paras],
        }

    ends = chapters[1:] + [dur]
    for i, (t, e) in enumerate(zip(chapters, ends)):
        frame(mp4, t + min(3.0, (e - t) * 0.5), os.path.join(out_dir, f'step-{i + 1:02d}.webp'))

    data.append({'n': n, 'slug': slug, 'youtubeId': yt, 'duration': dur, 'uploadDate': UPLOAD_DATE,
                 'chapters': [{'t': t, 'end': e} for t, e in zip(chapters, ends)], 'i18n': i18n})
    print(f'{n} {slug}: {dur}s, {len(chapters)} bölüm')

os.makedirs(os.path.join(ROOT, 'src', 'data'), exist_ok=True)
json.dump(data, open(os.path.join(ROOT, 'src', 'data', 'tutorials.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('tamam')
