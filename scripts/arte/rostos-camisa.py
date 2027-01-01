# Para cada rosto: foto 360x450, mapa de tecido (cinza com alfa = recorte da camisa), linha da gola e ponto do escudo.
import json, base64, io, numpy as np
from PIL import Image, ImageFilter
from rembg import remove, new_session
sess = new_session("u2net_human_seg")
# fontes em arte/rostos-fontes/<id>.jpg (a imagem original gerada, sem cortar); uso: python rostos-camisa.py [ids...]
import sys, os
RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
IDS = sys.argv[1:] or sorted(f[:-4] for f in os.listdir(os.path.join(RAIZ, 'arte/rostos-fontes')) if f.endswith('.jpg'))
SRC = {k: os.path.join(RAIZ, 'arte/rostos-fontes', k + '.jpg') for k in IDS}
W, H = 360, 450
out = {}
for k, f in SRC.items():
    im = Image.open(f).convert('RGB')
    w, h = im.size; tw = int(h * 0.8)
    if w > tw: im = im.crop(((w - tw) // 2, 0, (w - tw) // 2 + tw, h))
    big = im.resize((720, 900), Image.LANCZOS)
    pessoa = np.array(remove(big, session=sess, only_mask=True)).astype(float) / 255
    a = np.array(big.filter(ImageFilter.GaussianBlur(3))).astype(float) / 255
    mx, mn = a.max(2), a.min(2); sat = (mx - mn) / (mx + 1e-6); lum = a.mean(2)
    hh, ww = pessoa.shape
    yy = np.arange(hh)[:, None] * np.ones((1, ww))
    # pele: saturação mais alta e tom quente; camisa: cinza
    quente = (a[..., 0] - a[..., 2])
    cinza = np.clip((0.2 - sat) / 0.1, 0, 1) * np.clip((0.06 - quente) / 0.05, 0, 1) * (1 - np.clip((quente - 0.015) / 0.02, 0, 1) * (lum < 0.4))
    # a camisa começa embaixo do queixo: primeiro ponto, no centro, onde a pessoa fica cinza por várias linhas
    col = cinza[:, ww // 2 - 20: ww // 2 + 20].mean(1) * pessoa[:, ww // 2 - 20: ww // 2 + 20].mean(1)
    inicio = next((y for y in range(int(hh * 0.45), hh - 20) if col[y:y + 15].mean() > 0.6), int(hh * 0.62))
    xx = np.ones((hh, 1)) * np.arange(ww)[None, :]
    dist = np.clip(np.abs(xx - ww / 2) / (0.2 * ww), 0, 1)
    lado = hh * 0.5 + (80 if k in ('r18', 'r04', 'r12', 'r25', 'r26') else 0)  # cabelo comprido cai nos ombros: o recorte começa abaixo dele
    comeco = (inicio - 28) * (1 - dist) + lado * dist
    abaixo = np.clip((yy - comeco) / 14, 0, 1)
    # camiseta quase preta (r24, r25): o escuro vale no peito todo, não só nas laterais
    escuro = np.clip((0.22 - lum) / 0.08, 0, 1) * (1 if k in ('r24', 'r25') else np.clip((dist - 0.45) / 0.2, 0, 1))
    m = np.clip(pessoa * 1.2, 0, 1) * np.maximum(cinza, escuro) * abaixo
    mi = Image.fromarray((np.clip(m * 1.6, 0, 1) * 255).astype('uint8')).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(1.5))
    m = np.array(mi).astype(float) / 255
    # tecido: luminância suavizada, normalizada para 0,5 = cor pura
    g = np.array(Image.fromarray((lum * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(2.5))).astype(float) / 255
    ref = np.median(g[m > 0.6]) if (m > 0.6).any() else 0.3
    tec = np.clip(0.5 * g / ref, 0.08, 0.95)
    rgba = np.dstack([tec, tec, tec, m])
    tecido = Image.fromarray((rgba * 255).astype('uint8'), 'RGBA').resize((W, H), Image.LANCZOS)
    foto = big.resize((W, H), Image.LANCZOS)
    # gola: borda de cima do recorte no meio do peito, ajustada numa parábola (a gola é uma curva lisa)
    ms = np.array(tecido)[..., 3].astype(float) / 255
    pts = []
    for x in range(120, 241, 6):
        ys = np.where(ms[:, x] > 0.5)[0]
        if len(ys): pts.append((x, int(ys[0])))
    if len(pts) >= 6:
        xs = np.array([p[0] for p in pts], float); ys = np.array([p[1] for p in pts], float)
        bom = ys > ys.max() - 40
        c = np.polyfit(xs[bom], ys[bom], 2)
        if c[0] > 0: c = np.polyfit(xs[bom], ys[bom], 1).tolist(); c = [0.0] + c
        gx = list(range(128, 233, 8)); gy = [float(np.polyval(c, x)) for x in gx]
        gola = ' '.join(f'{x},{y:.0f}' for x, y in zip(gx, gy))
        topo = min(gy)
    else:
        gola, topo = '', 330
    def b64(img, fmt, **kw):
        bio = io.BytesIO(); img.save(bio, fmt, **kw); return base64.b64encode(bio.getvalue()).decode()
    out[k] = {'foto': 'data:image/webp;base64,' + b64(foto, 'WEBP', quality=82), 'tecido': 'data:image/webp;base64,' + b64(tecido, 'WEBP', quality=80), 'gola': gola, 'escudo': [250, min(440, topo + 70)]}
    print(k, inicio, len(out[k]['tecido']) // 1024, 'KB', flush=True)
json.dump(out, open(os.path.join(RAIZ, 'arte/rostos-camisa.json'), 'w'))  # depois: colar foto, tecido, gola e escudo em app/visual/rostos-reais.ts
