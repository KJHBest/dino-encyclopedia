"""Qwen-Image 그림에 남는 아주 옅은 4픽셀 격자무늬 지우기

그림을 16개(4x4)의 자리로 나눠, 주변보다 늘 밝거나 어두운 자리의 버릇만 빼요. 진짜 무늬는 그대로 남아요.
"""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter


def degrid(im, period=4, near=2.5, wide=7):
    a = np.asarray(im.convert("RGB"), np.float32)
    low = gaussian_filter(a, (1.6, 1.6, 0))
    hp = np.clip(a - low, -14, 14)  # 진한 무늬(털, 눈)에 끌려가지 않게
    fix = np.zeros_like(a)
    for i in range(period):
        for j in range(period):
            p = hp[i::period, j::period]
            u, v = gaussian_filter(p, (near, near, 0)), gaussian_filter(p, (wide, wide, 0))
            # 가까이와 멀리가 같은 말을 할 때만, 더 작은 쪽만큼 고쳐요 (매끈한 하늘에 무늬가 옮지 않게)
            fix[i::period, j::period] = np.where(u * v > 0, np.where(np.abs(u) < np.abs(v), u, v), 0)
    base = np.zeros_like(a)
    h, w = a.shape[0] // period * period, a.shape[1] // period * period
    m = fix[:h, :w].reshape(h // period, period, w // period, period, 3).mean((1, 3))
    base[:h, :w] = m.repeat(period, 0).repeat(period, 1)
    fix[:h, :w] -= base[:h, :w]
    return Image.fromarray(np.clip(a - fix + 0.5, 0, 255).astype(np.uint8))
