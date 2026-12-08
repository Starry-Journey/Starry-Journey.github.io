# 已归档：星盘前端

`astro.js`（Canvas 星盘轮）与 `astro.css` 于 2026-12 从 `source/` 移到这里，原因是 `/astro/`
页面改成了案例页，不再加载任何排盘前后端。

保留而非删除的理由：

- 它是「黄经 → 极坐标 → 环形图」这套做法的完整实现，重做桌面/网页版时可以直接参照。
- 计算层在私有仓库 `starry-platform` 的 `apps/api/app/astrology.py`（146 行，`pyswisseph`）。

如果确认不再需要，`git rm -r archive/legacy-astro` 即可。
