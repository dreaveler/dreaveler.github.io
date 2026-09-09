"use strict";

// Keep existing bookmarks to the old blog pagination working after moving its index.
hexo.extend.generator.register("personal_pagination_redirects", function(locals) {
  const perPage = this.config.index_generator.per_page;
  if (!perPage) return [];
  const pages = Math.ceil(locals.posts.length / perPage);
  const routes = [];
  for (let page = 2; page <= pages; page++) {
    const target = `/personal/page/${page}/`;
    routes.push({
      path: `page/${page}/index.html`,
      data: `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${target}"><link rel="canonical" href="${this.config.url}${target}"><title>个人主页</title></head><body><a href="${target}">前往个人主页</a></body></html>`
    });
  }
  return routes;
});
