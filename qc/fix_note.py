# -*- coding: utf-8 -*-
import io, sys
p = r'C:\Users\user\.openclaw\workspace\memory\2026-12-09.md'
with io.open(p, 'r', encoding='utf-8') as f:
    txt = f.read()
marker = '## v2 Christmas Game Show'
i = txt.find(marker)
if i >= 0:
    txt = txt[:i].rstrip() + '\n\n'
add = """## v2 Christmas Game Show 交付（01:08）
- v2 渲染层完成并打包：dist\\ChristmasLottery-1.0.0-portable.exe（74.6MB，冒烟通过）；v1 备份 dist\\archive\\...-v1.exe。
- 修复：animateNum 负值（k 钳制）、reel 落点双时钟（t0 取 rAF 首帧）、月亮 0.84W→0.62W 避右面板。
- QC 教训：headless 虚拟时间 rAF 停帧、真窗/headless CDP captureScreenshot 首张后挂起——动态仪式像素无法本机抓帧；仪式 overlay CSS 逐行复核为类驱动显式终态，真浏览器必现。待 Zac 跑 exe 验收仪式/终态视觉。
- 工具留存：qc\\auto.html（iframe harness + 诊断）、qc\\cdp-shot.js、tools\\qc-server.js（/slow 端点）。
- 教训复记：PS 管道传 CJK here-string 给 Add-Content 即使 -Encoding UTF8 也会变 ?；内存追加用 python io.open UTF-8。
"""
with io.open(p, 'w', encoding='utf-8') as f:
    f.write(txt + add)
print('FIXED', len(txt), len(add))