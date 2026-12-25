#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""GDPUDev 双斜杠标参数化生成器 —— 用函数画出 gdpu_gamedev_hub_logo.svg

几何（512×512 设计坐标，中心 256,256）：
  · 两条 45° 平行粗斜杠（线宽 28，两端水平平切）——构成中心平行四边形的左右两边
  · 上下两条水平细横杠（线宽 16，两端沿 45° 斜切，与斜杠同向）
  · 四条笔画各带一条尾巴：沿各自笔画轴向，从"被它穿过的那条笔画"的外沿量起；
    另一端与该外沿齐平（不再多出小凸头）。
      - 斜杠尾巴（向上 / 向下，斜向）长度 L_V
      - 横杠尾巴（向左 / 向右，水平）长度 L_H
  · 整体 180° 中心对称，通体初音绿单色 #39C5BB

改 L_V / L_H（尾巴长度）、h（横杠中心距的一半）、tb / ts（线宽）、k（斜杠中心距）即可重新出图：
    python scripts/build_logo.py            # 生成 gdpu_gamedev_hub_logo.svg
"""
import math
import os

# ---- 可调参数（设计坐标，512 画布，中心 256,256）----
CX = CY = 256.0
H = 48.0          # 横杠中心线距中心 ±H
TB = 16.0         # 横杠线宽
K = 72.0          # 斜杠中心线 x+y = CX+CY ± K
TS = 28.0         # 斜杠垂直方向的线宽
L_V = 140.0       # 斜杠尾巴长度（上 / 下，沿 45° 轴向）
L_H = 104.0       # 横杠尾巴长度（左 / 右，沿水平轴向）
FIT = 452.0       # 出图时整体等比放大到画布内的最大边长
FILL = "#39C5BB"


def build_mark(L_V=L_V, L_H=L_H, cx=CX, cy=CY, h=H, tb=TB, k=K, ts=TS):
    """返回 {polys, core, bbox, consts}；四个四边形即四条笔画。"""
    e = ts / math.sqrt(2.0)                 # 斜杠边线在 (x+y) 上的偏移
    yT = cy - h - tb / 2.0                  # 上横杠外沿 y
    yB = cy + h + tb / 2.0                  # 下横杠外沿 y
    sA = cx + cy - k                        # 左斜杠中心线 x+y
    sB = cx + cy + k                        # 右斜杠中心线 x+y
    sLoA, sHiA = sA - e, sA + e
    sLoB, sHiB = sB - e, sB + e
    d = L_V / math.sqrt(2.0)                # 斜杠尾巴的竖直投影

    # 笔画 1：左斜杠 —— 尾巴在上方（穿过上横杠外沿 yT 再向上 L_V），下端齐平于下横杠外沿 yB
    slashA = [[sLoA - (yT - d), yT - d], [sHiA - (yT - d), yT - d],
              [sHiA - yB, yB], [sLoA - yB, yB]]
    # 笔画 2：右斜杠 —— 上端齐平于上横杠外沿 yT，尾巴在下方（穿过 yB 再向下 L_V）
    slashB = [[sLoB - yT, yT], [sHiB - yT, yT],
              [sHiB - (yB + d), yB + d], [sLoB - (yB + d), yB + d]]

    def bar(y0, cL, cR):
        return [[cL - y0, y0], [cR - y0, y0],
                [cR - (y0 + tb), y0 + tb], [cL - (y0 + tb), y0 + tb]]

    # 笔画 3：上横杠 —— 尾巴在左侧（越过左斜杠外沿 sLoA 再向左 L_H），右端齐平于右斜杠外沿 sHiB
    barTop = bar(yT, sLoA - L_H, sHiB)
    # 笔画 4：下横杠 —— 左端齐平于左斜杠外沿 sLoA，尾巴在右侧（越过 sHiB 再向右 L_H）
    barBot = bar(yB - tb, sLoA, sHiB + L_H)

    # 中心平行四边形（四条笔画中心线围成）
    yt, yb = cy - h, cy + h
    core = [[sA - yt, yt], [sB - yt, yt], [sB - yb, yb], [sA - yb, yb]]

    polys = [slashA, slashB, barTop, barBot]
    xs = [p[0] for q in polys for p in q]
    ys = [p[1] for q in polys for p in q]
    return {"polys": polys, "core": core,
            "bbox": (min(xs), min(ys), max(xs), max(ys)),
            "consts": {"L_V": L_V, "L_H": L_H, "e": e, "yT": yT, "yB": yB,
                       "sLoA": sLoA, "sHiA": sHiA, "sLoB": sLoB, "sHiB": sHiB}}


def _scale(polys, S, cx=CX, cy=CY):
    return [[[round(cx + (x - cx) * S, 1), round(cy + (y - cy) * S, 1)] for x, y in poly]
            for poly in polys]


def _path(poly):
    d = "M" + " L".join(("%g %g" % (x, y)) for x, y in poly) + " Z"
    return d


def to_svg(mark=None):
    mark = mark or build_mark()
    x0, y0, x1, y1 = mark["bbox"]
    S = FIT / max(x1 - x0, y1 - y0)
    scaled = _scale(mark["polys"], S)
    c = mark["consts"]
    lines = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="GDPUDev mark">',
        "  <title>GDPUDev</title>",
        "  <!-- 初音绿单色 #39C5BB · 双斜杠标 · 由 scripts/build_logo.py 的 build_mark() 生成；斜杠尾巴 L_V=%g · 横杠尾巴 L_H=%g -->" % (c["L_V"], c["L_H"]),
        '  <g fill="%s">' % FILL,
    ]
    for poly in scaled:
        lines.append('    <path d="%s"/>' % _path(poly))
    lines.append("  </g>")
    lines.append("</svg>")
    return "\n".join(lines) + "\n"


def main():
    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out = os.path.join(here, "gdpu_gamedev_hub_logo.svg")
    mark = build_mark()
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write(to_svg(mark))
    x0, y0, x1, y1 = mark["bbox"]
    c = mark["consts"]
    print("L_V=%g  L_H=%g  bbox=%.1f,%.1f → %.1f,%.1f  (%.1f×%.1f)" % (c["L_V"], c["L_H"], x0, y0, x1, y1, x1 - x0, y1 - y0))
    print("written:", out)


if __name__ == "__main__":
    main()
