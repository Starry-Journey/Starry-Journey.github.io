/* 博客评论区（归档版）
 *
 * 2026-12：自建评论服务（FastAPI + PostgreSQL + nginx :8443）已随服务器归档。
 * 这里不再发起任何网络请求，只渲染一条说明，避免读者看到转圈或报错。
 *
 * 想恢复真实评论：
 *   1) 打开 https://giscus.app/zh-CN ，填仓库 Starry-Journey/Starry-Journey.github.io
 *   2) 抄下 data-repo-id / data-category-id，填进 _config.stellar.yml 的 comments.giscus
 *   3) 把 comments.service 设为 giscus
 *   4) 删掉 _config.yml 里对 comments.js 的 inject
 */
(function () {
  'use strict';

  var path = decodeURIComponent(location.pathname);
  if (path === '/') return;
  if (/^\/(archives|categories|tags|search|page\/|news\/?$|astro\/?$)/.test(path)) return;
  if (document.querySelector('.blog-comments')) return;

  var host = document.querySelector('.md-text.content');
  if (!host) return;

  var sec = document.createElement('section');
  sec.className = 'blog-comments';
  sec.innerHTML =
    '<h3>评论</h3>' +
    '<p class="bc-note bc-note-off">评论区已随服务器一并归档，暂时关闭。</p>' +
    '<p class="bc-note">想聊这篇内容，欢迎到 <a href="https://github.com/Starry-Journey/Starry-Journey.github.io/issues" target="_blank" rel="noopener noreferrer">GitHub 仓库</a> 开 issue。</p>';
  host.appendChild(sec);
})();
