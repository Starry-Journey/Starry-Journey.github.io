---
layout: page
menu_id: astro
title: 星盘（已归档）
description: 一个已归档的小项目：Swiss Ephemeris 排盘、Canvas 轮盘、AI 解读，以及它为什么被关掉。
rightbar: false
---

<div class="archive-banner">
<b>已归档 · 2026-12</b>　这个页面曾经可以直接排盘。为了让整站回到纯静态，后端（FastAPI + PostgreSQL + DeepSeek 调用）已经停止，功能随之关闭。下面是它留下的记录。
</div>

## 它曾经做什么

输入出生日期、时间、地点，服务端用 **Swiss Ephemeris** 算出十颗行星与北交点的黄经、十二宫（Placidus）与主要相位，前端在 Canvas 上画一张可交互的星盘轮，再让 DeepSeek 写一段中文解读。还支持今日行运、双人合盘、保存到账号、导出分享卡。

现在这些都不再运行了。留在这里的是它的做法和一个判断。

## 怎么实现的

| 层 | 技术 | 位置 |
|---|---|---|
| 计算 | `pyswisseph`：`calc_ut` 取黄经、`houses` 取宫头、相位差带容许度 | `platform/apps/api/app/astrology.py`（146 行） |
| 接口 | FastAPI 路由 `/v1/charts`、`/transits`、`/synastry`、`/reading` | `platform/apps/api/app/routers/charts.py` |
| 存储 | PostgreSQL，出生数据加密，90 天过期 | `platform/apps/api/app/models.py` |
| 提示词 | 系统人设 + 把星盘压成一句中文摘要 | `platform/apps/api/app/reading.py` |
| 绘制 | Canvas 2D 手写极坐标：黄道环、宫头虚线、相位连线、行星符号 | `blog-project/source/js/astro.js` |

有意思的部分其实只有一处：**星盘的「轮」并不神秘**，它就是把黄经映射成极角（`Math.PI - (lon - asc)`），再在几个半径环上写文字。整个绘制逻辑不到 200 行。

## 为什么关掉

- 它需要一台常驻服务器：评论、星盘、AI 转发共用同一个 FastAPI 进程和 PostgreSQL，为了一个几乎没人用的功能，得一直付 VPS 月费并维护证书、备份、监控。
- 它没有用户。没有流量意味着这些服务在解决一个不存在的问题。
- 维护成本是真金白银的注意力，而注意力应该给更值得的项目。

留着它的唯一理由是「写过」，而「写过」这件事存一个仓库就够了，不需要一台机器一直开着。

## 如果还想用

- **自己排盘**：重做桌面版其实很轻——计算层 146 行可以原样复用，界面用 `PySide6` 的 `QPainter` 照着 `astro.js` 的极坐标画一遍即可；AI 解读在桌面端直连 DeepSeek，不再需要任何中转服务器。
- **想给别人用**：`astronomy-engine`（浏览器端计算，约 100 KB）配几十行 Placidus 宫位公式，就能做成零后端的网页版。

两条路都比养一台 VPS 便宜，也都比现在更自由。只是暂时不打算做——这是取舍，不是能力边界。
