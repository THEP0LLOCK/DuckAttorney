# 검은 배경 스프라이트를 투명하게: python3 cutout.py <원본.png> <새 파일.png> (원본은 건드리지 않는다)
import sys, os, numpy as np
from PIL import Image, ImageFilter, ImageDraw
src, out = sys.argv[1:3]
im = Image.open(src).convert('RGB'); a = np.array(im); W, H = im.size
P = 12
lum = np.array(Image.fromarray(a.max(2)).filter(ImageFilter.GaussianBlur(1.6)))   # 압축 잡티 무시
dark = np.pad(lum <= 9, ((P, 0), (P, P)), constant_values=True); dark = np.pad(dark, ((0, P), (0, 0)), mode='edge')
def dilate(m, r):
    o = m.copy(); h, w = m.shape
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            if dx * dx + dy * dy <= r * r + 1:
                o[max(0, dy):h + min(0, dy), max(0, dx):w + min(0, dx)] |= m[max(0, -dy):h + min(0, -dy), max(0, -dx):w + min(0, -dx)]
    return o
R = 4
core = ~dilate(~dark, R)                       # 좁은 먹선으로 새지 않게 침식
def flood(m, r):                                # 마스크 m 안에서 r 이 퍼지는 영역
    def sweep(m, r):
        w = np.pad(m, ((0, 0), (1, 0))).astype('int8').ravel(); start = np.diff(w, prepend=0) == 1
        ids = np.cumsum(start).reshape(m.shape[0], -1)[:, 1:] * m; hit = np.bincount(ids.ravel(), r.ravel()) > 0; hit[0] = False; return hit[ids]
    while True:
        n = r.sum(); r = sweep(m, r); r = sweep(m.T, r.T).T
        if r.sum() == n: return r
core[-P:] = False                              # 아래 변에서는 번지지 않게
one = np.zeros_like(core); one[0, 0] = True; bg = flood(core, one)
# 팔과 몸 사이의 막힌 빈틈(넓고 순수하게 검은 곳)
A = np.pad(a.max(2), P); seed = ~dilate(~(core & ~bg), 9)
while seed.any():
    one = np.zeros_like(core); one[tuple(np.argwhere(seed)[0])] = True; c = flood(core, one); seed &= ~c
    print('hole', c.sum(), 'yx', (np.argwhere(c).mean(0) - P).round(), 'mean', A[c].mean().round(2), 'max', A[c].max())
    if c.sum() > 10000 and A[c].mean() < 1.2: bg |= c
bg = dilate(bg, R - 1); bg[-P:] = bg[-P - 1]; bg &= dark                  # 얇은 먹선을 남긴다
for poly in sys.argv[3:]:                      # 지키고 싶은 검은 곳(소매 안쪽 등): x,y,x,y,...
    m = Image.new('L', bg.shape[::-1]); ImageDraw.Draw(m).polygon([int(v) + P for v in poly.split(',')], fill=1); bg &= np.array(m) == 0
al = Image.fromarray(((~bg) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.7))
al = np.clip((np.array(al)[P:-P, P:-P] / 255. - .25) / .5, 0, 1); al = (al * 255).round().astype('uint8')   # 톱니를 다듬은 1px 안팎의 부드러운 가장자리
os.makedirs(os.path.dirname(out), exist_ok=True)
Image.fromarray(np.dstack([a, al])).save(out, optimize=True); print(out, W, H, os.path.getsize(out) // 1024, 'KB')
